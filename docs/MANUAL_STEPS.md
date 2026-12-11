# Manual Steps — Random Games (`randomgames.zochil.shop`)

The `erxes (3.0)` workspace for **Random games тоглоомын дэлгүүр** is currently `NOT SET`. Complete these admin steps once the erxes 3.0 workspace and live merchant credentials are provisioned:

## 1. Provision erxes 3.0 Workspace & Custom Domain
- Create/provision the **Random Games** erxes 3.0 workspace.
- Set `ERXES_API_URL` and `ERXES_APP_TOKEN` in **Vercel Project Settings → Environment Variables**.
- Connect custom domain (when ready).

## 2. QPay v2 Payment Setup (`[1.2]`)
- **Admin path:** `Settings → Payments → QPay`
- Configure live QPay v2 merchant credentials (verified `has_qpay: true` on `randomgames.zochil.shop`, settlement Хаан Банк `5301758365` · `Норовсамбуу Түмэннаст`).
- Set Vercel environment variables:
  - `QPAY_BASE_URL=https://merchant.qpay.mn/v2`
  - `QPAY_USERNAME`
  - `QPAY_PASSWORD`
  - `QPAY_INVOICE_CODE`
  - `QPAY_CALLBACK_URL=https://randomgames-web.vercel.app/api/payments/qpay/callback`

## 3. eBarimt PosAPI 3.0 Setup (`[1.3]`)
- **Admin path:** `Settings → Integrations → eBarimt (PosAPI)`
- Set Vercel environment variables: `EBARIMT_POSAPI_URL`, `EBARIMT_MERCHANT_TIN`, `EBARIMT_BRANCH_NO`, `EBARIMT_DISTRICT_CODE`.

## 4. Delivery Zones, Fees & Order Statuses (`[1.4]`)
- **Admin path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- Mirror Random Games' verified delivery rules:
  - **Улаанбаатар хот (`ub_standard`):** `7,000₮` · 24–48 цагт хүргэнэ (`100,000₮+` **ҮНЭГҮЙ**)
  - **Орон нутаг — Драгон автобусанд ачуулах (`countryside_dragon`):** `7,000₮` · Драгон төвөөс орон нутгийн автобусанд ачуулна
  - **Хан-Уул дүүргээс өөрөө авах (`pickup_khan_uul`):** `0₮` · Урьдчилан цаг тохирч авах (`89117595`)
- Mirror the 7 order statuses:
  `pending_payment` → `payment_verified` → `packing` → `dispatched` → `out_for_delivery` → `delivered` / `cancelled`.

## 5. Production Smoke Test (`[1.5]`)
- After setting live QPay and PosAPI 3.0 credentials, run a live 100₮ checkout to confirm live QR rendering, callback settlement, and real DDTD/lottery issuance.
