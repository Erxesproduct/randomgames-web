import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3212;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const catalogPath = path.join(process.cwd(), "src", "data", "catalog.json");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));

async function waitForServer(timeoutMs = 30000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for Next.js server on ${BASE_URL}`);
}

async function run() {
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
    shell: false,
    env: { ...process.env, NODE_ENV: "production" },
  });

  let stderrBuf = "";
  server.stderr.on("data", (chunk) => {
    stderrBuf += chunk.toString();
  });

  try {
    await waitForServer();
    console.log(`[e2e] Next.js production server ready at ${BASE_URL}`);

    // 1. Verify all storefront pages + every product PDP return HTTP 200
    const routes = [
      "/",
      "/shop",
      "/journal",
      "/delivery",
      "/wishlist",
      "/cart",
      "/checkout",
      "/orders",
      "/account",
      ...catalog.products.map((p) => `/products/${p.slug}`),
    ];

    for (const route of routes) {
      const res = await fetch(`${BASE_URL}${route}`);
      assert.equal(res.status, 200, `Expected HTTP 200 for ${route}, got ${res.status}`);
      const html = await res.text();
      assert.ok(html.length > 500, `Unexpectedly short HTML on ${route}`);
    }
    console.log(
      `[e2e] Verified ${routes.length} storefront routes (all ${catalog.products.length} games + ${catalog.articles.length} articles)`
    );

    // 2. Verify QPay, eBarimt & Orders config endpoints
    const qpayStatus = await fetch(`${BASE_URL}/api/payments/qpay`).then((r) => r.json());
    assert.equal(qpayStatus.provider, "QPay v2");
    assert.equal(qpayStatus.erxesAdminPath, "Settings → Payments → QPay");

    const ebarimtStatus = await fetch(`${BASE_URL}/api/ebarimt`).then((r) => r.json());
    assert.equal(ebarimtStatus.provider, "eBarimt PosAPI 3.0");
    assert.equal(ebarimtStatus.erxesAdminPath, "Settings → Integrations → eBarimt (PosAPI)");

    const orderMeta = await fetch(`${BASE_URL}/api/orders`).then((r) => r.json());
    assert.equal(orderMeta.deliveryZones.length, 3);
    assert.equal(orderMeta.orderStatuses.length, 7);
    console.log("[e2e] Verified QPay, eBarimt & Delivery/Order Status API endpoints");

    const effPrice = (id) => {
      const p = catalog.products.find((x) => x.id === id);
      assert.ok(p, `Product ${id} missing`);
      return p.salePrice !== null && p.salePrice < p.price ? p.salePrice : p.price;
    };

    // 3. B2C UB Standard Delivery (< 100,000 MNT -> 7,000 MNT delivery fee)
    // Sling Puck 588497 (25,000) + Ring Toss 569307 (30,000) = 55,000 + 7,000 = 62,000
    const expB2cSub = effPrice(588497) + effPrice(569307);
    const b2cRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: 588497, quantity: 1 },
          { productId: 569307, quantity: 1 },
        ],
        deliveryZone: "ub_standard",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Б.Анар",
          phone: "89117595",
          email: "test@randomgames.mn",
          city: "Улаанбаатар",
          district: "Хан-Уул дүүрэг",
          addressLine: "15-р хороо",
        },
      }),
    });
    assert.equal(b2cRes.status, 201);
    const b2cData = await b2cRes.json();
    assert.equal(b2cData.order.subtotalMnt, expB2cSub);
    assert.equal(b2cData.order.deliveryFeeMnt, 7000);
    assert.equal(b2cData.order.totalMnt, expB2cSub + 7000);
    assert.ok(b2cData.order.qpayInvoice.deepLinks.length >= 6);

    const receiptRes = await fetch(
      `${BASE_URL}/orders/${encodeURIComponent(b2cData.order.orderNumber)}`
    );
    assert.equal(receiptRes.status, 200);
    console.log(
      `[e2e] Verified B2C UB standard order ${b2cData.order.orderNumber}: ${expB2cSub} + 7,000 = ${b2cData.order.totalMnt} MNT`
    );

    // 4. B2C Free UB Delivery (>= 100,000 MNT -> 0 MNT fee)
    // Screaming Chicken 569407 (45,000) + Magnetic Chess 569416 (30,000) + Hand Football 587098 (30,000) = 105,000
    const expFreeSub = effPrice(569407) + effPrice(569416) + effPrice(587098);
    assert.ok(expFreeSub >= 100000);
    const freeRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: 569407, quantity: 1 },
          { productId: 569416, quantity: 1 },
          { productId: 587098, quantity: 1 },
        ],
        deliveryZone: "ub_standard",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Э.Тэмүүлэн",
          phone: "99110022",
          city: "Улаанбаатар",
          district: "Сүхбаатар дүүрэг",
          addressLine: "1-р хороо",
        },
      }),
    });
    assert.equal(freeRes.status, 201);
    const freeData = await freeRes.json();
    assert.equal(freeData.order.deliveryFeeMnt, 0);
    assert.equal(freeData.order.freeDeliveryApplied, true);
    assert.equal(freeData.order.totalMnt, expFreeSub);
    console.log(
      `[e2e] Verified free UB delivery >= 100k order ${freeData.order.orderNumber}: ${expFreeSub} MNT (fee=0)`
    );

    // 5. B2B Khan-Uul Pickup (0 MNT fee) + valid 7-digit РД
    const expB2bSub = effPrice(569235) + effPrice(569403);
    const b2bRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: 569235, quantity: 1 },
          { productId: 569403, quantity: 1 },
        ],
        deliveryZone: "pickup_khan_uul",
        paymentMethod: "bank_transfer",
        ebarimtType: "organization",
        companyRegister: "5123456",
        companyName: "Рандом Гэймс ХХК",
        customer: {
          fullName: "Д.Эрдэнэ",
          phone: "89117595",
          city: "Улаанбаатар",
          district: "Хан-Уул дүүрэг (Random Games)",
          addressLine: "Хан-Уул дүүрэг (өөрөө авах)",
        },
      }),
    });
    assert.equal(b2bRes.status, 201);
    const b2bData = await b2bRes.json();
    assert.equal(b2bData.order.deliveryFeeMnt, 0);
    assert.equal(b2bData.order.totalMnt, expB2bSub);
    assert.equal(b2bData.order.ebarimt.companyRegister, "5123456");
    console.log(
      `[e2e] Verified B2B Khan-Uul pickup order ${b2bData.order.orderNumber}: ${expB2bSub} MNT (РД=5123456)`
    );

    // 6. Reject invalid 5-digit B2B company register
    const invalidB2b = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 569403, quantity: 1 }],
        deliveryZone: "ub_standard",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "12345",
        customer: {
          fullName: "Тест",
          phone: "89117595",
          city: "Улаанбаатар",
          district: "Хан-Уул дүүрэг",
          addressLine: "Тест хаяг",
        },
      }),
    });
    assert.equal(invalidB2b.status, 400);
    console.log("[e2e] Verified invalid 5-digit B2B register rejected (HTTP 400)");
    console.log("[e2e] ALL CHECKS PASSED!");
  } catch (err) {
    if (stderrBuf) console.error("[e2e] Server stderr:\n", stderrBuf);
    throw err;
  } finally {
    server.kill("SIGTERM");
  }
}

run().catch((err) => {
  console.error("[e2e] FAILED:", err);
  process.exit(1);
});
