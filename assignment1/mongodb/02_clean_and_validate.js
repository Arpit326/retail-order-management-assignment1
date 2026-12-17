// Run after 01_setup_and_seed.js
const retail = db.getSiblingDB("retail_order_management");
const rawCounts = {
  customers: retail.customers_raw.countDocuments(),
  products: retail.products_raw.countDocuments(),
  orders: retail.orders_raw.countDocuments(),
  payments: retail.payments_raw.countDocuments()
};

const canonicalCustomers = [];
const seenEmails = new Set();
retail.customers_raw.find().sort({ customer_id: 1 }).forEach(c => {
  const email = c.email ? String(c.email).trim().toLowerCase() : null;
  if (email && seenEmails.has(email)) return;
  if (email) seenEmails.add(email);
  const digits = c.phone ? String(c.phone).replace(/\D/g, "") : "";
  let phone = null;
  if (digits.length === 10) phone = "+91-" + digits;
  else if (digits.length === 11 && digits.startsWith("0")) phone = "+91-" + digits.slice(1);
  else if (digits.length === 12 && digits.startsWith("91")) phone = "+91-" + digits.slice(2);
  canonicalCustomers.push({
    customer_id: c.customer_id,
    name: String(c.name).trim(),
    email,
    phone,
    city: String(c.city).trim(),
    created_at: new Date(c.created_at + "T00:00:00Z")
  });
});

const categoryMap = {
  "electronics": "Electronics",
  "home and kitchen": "Home & Kitchen",
  "home & kitchen": "Home & Kitchen",
  "fashion": "Fashion",
  "grocery": "Grocery"
};
const canonicalProducts = [];
retail.products_raw.find().forEach(p => {
  const price = Number(p.unit_price);
  const categoryKey = String(p.category).trim().toLowerCase();
  if (!Number.isFinite(price) || price < 0 || !categoryMap[categoryKey]) return;
  canonicalProducts.push({
    product_id: p.product_id, name: String(p.name).trim(),
    category: categoryMap[categoryKey], unit_price: price,
    stock_qty: NumberInt(Math.max(0, Math.trunc(Number(p.stock_qty)))),
    active: Boolean(p.active)
  });
});

const validCustomerIds = new Set(canonicalCustomers.map(c => c.customer_id));
const validProductIds = new Set(canonicalProducts.map(p => p.product_id));
const canonicalOrders = [];
retail.orders_raw.find().forEach(o => {
  const orderDate = new Date(o.order_date);
  if (Number.isNaN(orderDate.getTime()) || !validCustomerIds.has(o.customer_id)) return;
  const items = (o.items || []).filter(i =>
    validProductIds.has(i.product_id) &&
    Number.isFinite(Number(i.unit_price)) && Number(i.unit_price) >= 0 &&
    Number.isInteger(Number(i.quantity)) && Number(i.quantity) > 0
  ).map(i => ({
    product_id: i.product_id,
    product_name: String(i.product_name).trim(),
    unit_price: Number(i.unit_price),
    quantity: NumberInt(Number(i.quantity))
  }));
  if (!items.length) return;
  const status = String(o.status).trim().toLowerCase();
  const statusMap = { placed: "Placed", processing: "Processing", shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled" };
  if (!statusMap[status]) return;
  canonicalOrders.push({
    order_id: o.order_id, customer_id: o.customer_id, order_date: orderDate,
    status: statusMap[status], currency: "INR", items
  });
});
const validOrderIds = new Set(canonicalOrders.map(o => o.order_id));
const methodMap = { upi: "UPI", card: "Card", "net banking": "Net Banking", cod: "COD" };
const paymentStatusMap = { successful: "Successful", pending: "Pending", failed: "Failed", refunded: "Refunded" };
const canonicalPayments = [];
retail.payments_raw.find().forEach(p => {
  if (!validOrderIds.has(p.order_id)) return;
  const method = methodMap[String(p.method).trim().toLowerCase()];
  const status = paymentStatusMap[String(p.status).trim().toLowerCase()];
  if (!method || !status || Number(p.amount) < 0) return;
  const paidAt = p.paid_at ? new Date(p.paid_at) : null;
  canonicalPayments.push({
    payment_id: p.payment_id, order_id: p.order_id,
    amount: Number(p.amount), method, status,
    paid_at: paidAt && !Number.isNaN(paidAt.getTime()) ? paidAt : null
  });
});

["customers", "products", "orders", "payments"].forEach(c => retail[c].drop());
if (canonicalCustomers.length) retail.customers.insertMany(canonicalCustomers);
if (canonicalProducts.length) retail.products.insertMany(canonicalProducts);
if (canonicalOrders.length) retail.orders.insertMany(canonicalOrders);
if (canonicalPayments.length) retail.payments.insertMany(canonicalPayments);

// Enforce unique identifiers and index fields used for lookups.
retail.customers.createIndex({ customer_id: 1 }, { unique: true });
retail.customers.createIndex({ email: 1 }, { unique: true, partialFilterExpression: { email: { $type: "string" } } });
retail.products.createIndex({ product_id: 1 }, { unique: true });
retail.orders.createIndex({ order_id: 1 }, { unique: true });
retail.orders.createIndex({ customer_id: 1 });
retail.payments.createIndex({ payment_id: 1 }, { unique: true });
retail.payments.createIndex({ order_id: 1 });

// Collection-level schema validation for the cleaned operational data.
retail.runCommand({ collMod: "customers", validator: { $jsonSchema: {
  bsonType: "object", required: ["customer_id", "name", "city", "created_at"],
  properties: { customer_id: { bsonType: "string" }, name: { bsonType: "string" },
    email: { bsonType: ["string", "null"] }, phone: { bsonType: ["string", "null"] },
    city: { bsonType: "string" }, created_at: { bsonType: "date" } }
}}, validationLevel: "strict" });
retail.runCommand({ collMod: "products", validator: { $jsonSchema: {
  bsonType: "object", required: ["product_id", "name", "category", "unit_price", "stock_qty"],
  properties: { product_id: { bsonType: "string" }, name: { bsonType: "string" },
    category: { enum: ["Electronics", "Home & Kitchen", "Fashion", "Grocery"] },
    unit_price: { bsonType: ["double", "int", "long", "decimal"], minimum: 0 },
    stock_qty: { bsonType: ["int", "long"], minimum: 0 }, active: { bsonType: "bool" } }
}}, validationLevel: "strict" });
retail.runCommand({ collMod: "orders", validator: { $jsonSchema: {
  bsonType: "object", required: ["order_id", "customer_id", "order_date", "status", "items"],
  properties: { order_id: { bsonType: "string" }, customer_id: { bsonType: "string" },
    order_date: { bsonType: "date" }, status: { enum: ["Placed", "Processing", "Shipped", "Delivered", "Cancelled"] },
    items: { bsonType: "array", minItems: 1, items: { bsonType: "object",
      required: ["product_id", "product_name", "unit_price", "quantity"],
      properties: { product_id: { bsonType: "string" }, product_name: { bsonType: "string" },
        unit_price: { bsonType: ["double", "int", "long", "decimal"], minimum: 0 },
        quantity: { bsonType: ["int", "long"], minimum: 1 } } } } }
}}, validationLevel: "strict" });
retail.runCommand({ collMod: "payments", validator: { $jsonSchema: {
  bsonType: "object", required: ["payment_id", "order_id", "amount", "method", "status"],
  properties: { payment_id: { bsonType: "string" }, order_id: { bsonType: "string" },
    amount: { bsonType: ["double", "int", "long", "decimal"], minimum: 0 },
    method: { enum: ["UPI", "Card", "Net Banking", "COD"] },
    status: { enum: ["Successful", "Pending", "Failed", "Refunded"] },
    paid_at: { bsonType: ["date", "null"] } }
}}, validationLevel: "strict" });

const countOrphans = (collection, from, localField, foreignField) => retail.getCollection(collection).aggregate([
  { $lookup: { from, localField, foreignField, as: "joined" } },
  { $match: { joined: { $size: 0 } } },
  { $count: "n" }
]).toArray().reduce((n, x) => n + x.n, 0);
const orphanOrderCustomers = countOrphans("orders", "customers", "customer_id", "customer_id");
const orphanPayments = countOrphans("payments", "orders", "order_id", "order_id");
const orphanOrderItems = retail.orders.aggregate([
  { $unwind: "$items" },
  { $lookup: { from: "products", localField: "items.product_id", foreignField: "product_id", as: "product" } },
  { $match: { product: { $size: 0 } } },
  { $count: "n" }
]).toArray().reduce((n, x) => n + x.n, 0);
const invalidQuantities = retail.orders.aggregate([
  { $unwind: "$items" },
  { $match: { "items.quantity": { $lte: 0 } } },
  { $count: "n" }
]).toArray().reduce((n, x) => n + x.n, 0);
const summary = {
  before: rawCounts,
  after: {
    customers: retail.customers.countDocuments(),
    products: retail.products.countDocuments(),
    orders: retail.orders.countDocuments(),
    payments: retail.payments.countDocuments()
  },
  integrityChecks: {
    orphanOrderCustomers,
    orphanPayments,
    orphanOrderItemProducts: orphanOrderItems,
    invalidOrderItemQuantities: invalidQuantities
  }
};
print("\\nDATA CLEANING AND VALIDATION SUMMARY");
printjson(summary);
if (orphanOrderCustomers || orphanPayments || orphanOrderItems || invalidQuantities) {
  throw new Error("Referential-integrity or quantity validation failed.");
}
