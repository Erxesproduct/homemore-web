import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3211;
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

    // 1. Verify all storefront routes return HTTP 200 (including prerendered & dynamic 630th PDP)
    const sampleSlug = catalog.products[0].slug;
    const tailSlug = catalog.products[catalog.products.length - 1].slug;
    const routes = [
      "/",
      "/shop",
      "/brands",
      "/videos",
      "/showroom",
      "/delivery",
      "/wishlist",
      "/cart",
      "/checkout",
      "/orders",
      "/account",
      `/products/${sampleSlug}`,
      `/products/${tailSlug}`,
    ];

    for (const route of routes) {
      const res = await fetch(`${BASE_URL}${route}`);
      assert.equal(res.status, 200, `Expected HTTP 200 for ${route}, got ${res.status}`);
      const html = await res.text();
      assert.ok(html.length > 500, `Unexpectedly short HTML on ${route}`);
    }
    console.log(
      `[e2e] Verified ${routes.length} storefront routes (catalog size: ${catalog.products.length}, videos: ${catalog.videos.length})`
    );

    // 2. Verify QPay, eBarimt & Orders config endpoints
    const qpayStatus = await fetch(`${BASE_URL}/api/payments/qpay`).then((r) => r.json());
    assert.equal(qpayStatus.provider, "QPay v2");
    assert.equal(qpayStatus.erxesAdminPath, "Settings → Payments → QPay");

    const ebarimtStatus = await fetch(`${BASE_URL}/api/ebarimt`).then((r) => r.json());
    assert.equal(ebarimtStatus.provider, "eBarimt PosAPI 3.0");
    assert.equal(ebarimtStatus.erxesAdminPath, "Settings → Integrations → eBarimt (PosAPI)");

    const orderMeta = await fetch(`${BASE_URL}/api/orders`).then((r) => r.json());
    assert.equal(orderMeta.deliveryZones.length, 4);
    assert.equal(orderMeta.orderStatuses.length, 7);
    console.log("[e2e] Verified QPay, eBarimt & Delivery/Order Status API endpoints");

    const effPrice = (id) => {
      const p = catalog.products.find((x) => x.id === id);
      assert.ok(p, `Product ${id} missing from catalog`);
      return p.salePrice !== null && p.salePrice < p.price ? p.salePrice : p.price;
    };

    // 3. B2C UB Standard Delivery (< 500,000 MNT -> 11,000 MNT delivery fee)
    const expB2cSub = effPrice(453598) + effPrice(783506);
    assert.ok(expB2cSub < 500000, "Expected B2C sample subtotal < 500,000 MNT");
    const b2cRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: 453598, quantity: 1 },
          { productId: 783506, quantity: 1 },
        ],
        deliveryZone: "ub_standard",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Б.Номин",
          phone: "99112233",
          email: "test@homemore.mn",
          city: "Улаанбаатар",
          district: "Хан-Уул дүүрэг",
          addressLine: "24-р хороо, Яармаг",
        },
      }),
    });
    assert.equal(b2cRes.status, 201);
    const b2cData = await b2cRes.json();
    assert.equal(b2cData.order.subtotalMnt, expB2cSub);
    assert.equal(b2cData.order.deliveryFeeMnt, 11000);
    assert.equal(b2cData.order.totalMnt, expB2cSub + 11000);
    assert.ok(b2cData.order.qpayInvoice.deepLinks.length >= 6);

    const receiptRes = await fetch(
      `${BASE_URL}/orders/${encodeURIComponent(b2cData.order.orderNumber)}`
    );
    assert.equal(receiptRes.status, 200);
    console.log(
      `[e2e] Verified B2C UB standard order ${b2cData.order.orderNumber}: ${expB2cSub} + 11,000 = ${b2cData.order.totalMnt} MNT`
    );

    // 4. B2C Free Delivery Threshold (>= 500,000 MNT -> 0 MNT delivery fee)
    const expFreeSub = effPrice(777856);
    assert.ok(expFreeSub >= 500000, "Expected free-delivery sample subtotal >= 500,000 MNT");
    const freeRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 777856, quantity: 1 }],
        deliveryZone: "ub_standard",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Э.Саруул",
          phone: "88110022",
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
      `[e2e] Verified free UB delivery >= 500k order ${freeData.order.orderNumber}: ${expFreeSub} MNT (fee=0)`
    );

    // 5. B2B Hunnu Mall F1 Pickup (0 MNT fee) + valid 7-digit РД
    const expB2bSub = effPrice(572441);
    const b2bRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 572441, quantity: 1 }],
        deliveryZone: "pickup_hunnu_mall",
        paymentMethod: "bank_transfer",
        ebarimtType: "organization",
        companyRegister: "5123456",
        companyName: "Хүннү Молл ХХК",
        customer: {
          fullName: "Д.Бат-Эрдэнэ",
          phone: "77772121",
          email: "b2b@homemore.mn",
          city: "Улаанбаатар",
          district: "Хүннү Шоппинг Молл · F1 давхар (Home&more)",
          addressLine: "Хүннү Шоппинг Молл F1 (өөрөө авах)",
        },
      }),
    });
    assert.equal(b2bRes.status, 201);
    const b2bData = await b2bRes.json();
    assert.equal(b2bData.order.deliveryFeeMnt, 0);
    assert.equal(b2bData.order.totalMnt, expB2bSub);
    assert.equal(b2bData.order.ebarimt.companyRegister, "5123456");
    console.log(
      `[e2e] Verified B2B Hunnu Mall pickup order ${b2bData.order.orderNumber}: ${expB2bSub} MNT (РД=5123456)`
    );

    // 6. Reject invalid 5-digit B2B company register
    const invalidB2b = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 453598, quantity: 1 }],
        deliveryZone: "ub_standard",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "12345",
        customer: {
          fullName: "Тест",
          phone: "99112233",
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
