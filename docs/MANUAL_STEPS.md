# Manual Steps — Home&more (`homemore.mn`)

The `erxes (3.0)` workspace for **Home&more** (`ХҮННҮ МОЛЛ ХХК`) is currently `NOT SET`. Complete the following admin configurations once the erxes 3.0 workspace and live merchant credentials are provisioned:

## 1. Provision erxes 3.0 Workspace & Custom Domain
- Create/provision the **Home&more** erxes 3.0 workspace.
- Set `ERXES_API_URL` and `ERXES_APP_TOKEN` in **Vercel Project Settings → Environment Variables** (never commit secrets).
- Connect custom domain `homemore.mn` in Vercel & DNS.

## 2. QPay v2 Payment Setup (`[1.2]`)
- **Admin path:** `Settings → Payments → QPay`
- Configure Home&more's live QPay v2 merchant credentials (verified `has_qpay: true` on `homemore.mn`, merchant template `Z_HOMEMORE_INVOICE`, settlement bank Хаан Банк `5003915179` · `ХҮННҮ МОЛЛ ХХК`).
- Set Vercel environment variables:
  - `QPAY_BASE_URL=https://merchant.qpay.mn/v2`
  - `QPAY_USERNAME`
  - `QPAY_PASSWORD`
  - `QPAY_INVOICE_CODE`
  - `QPAY_CALLBACK_URL=https://homemore.mn/api/payments/qpay/callback`

## 3. eBarimt PosAPI 3.0 Setup (`[1.3]`)
- **Admin path:** `Settings → Integrations → eBarimt (PosAPI)`
- Connect the live Mongolian Tax Authority PosAPI 3.0 bridge for `ХҮННҮ МОЛЛ ХХК` (matching `homemore.mn`'s policy: *"Захиалсан бараа хүргэгдэх үед НӨАТ-ийн баримт хамт хүргэгдэнэ."*).
- Set Vercel environment variables:
  - `EBARIMT_POSAPI_URL`
  - `EBARIMT_MERCHANT_TIN`
  - `EBARIMT_BRANCH_NO`
  - `EBARIMT_DISTRICT_CODE`

## 4. Delivery Zones, Fees & Order Statuses (`[1.4]`)
- **Admin path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- Mirror Home&more's delivery & flagship pickup rules:
  - **Улаанбаатар үндсэн хүргэлт (`ub_standard`):** `11,000₮` · Ажлын 1–3 өдөр (500,000₮+ **ҮНЭГҮЙ**)
  - **Улаанбаатар шуурхай хүргэлт (`ub_express`):** `18,000₮` · Өдөрт нь / 4–8 цагийн дотор
  - **Орон нутаг унаанд дайх (`countryside_cargo`):** `11,000₮` · 24–48 цагийн дотор орон нутгийн унаанд хүлээлгэн өгнө
  - **Хүннү Шоппинг Молл F1 — Өөрөө авах (`pickup_hunnu_mall`):** `0₮` · Өдөр бүр 10:00–21:00
- Mirror the 7 order statuses:
  `pending_payment` → `payment_verified` → `preparing` → `packed_at_hunnu` → `out_for_delivery` → `delivered` / `cancelled`.

## 5. Production Smoke Test (`[1.5]`)
- After setting live QPay and PosAPI 3.0 credentials in erxes admin & Vercel, place a live 100₮ checkout to confirm live QR rendering, callback settlement, and real DDTD/lottery issuance.
