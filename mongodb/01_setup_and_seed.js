// Run with mongosh: load("mongodb/01_setup_and_seed.js")
// WARNING: drops and recreates only the retail_order_management database.
const dbName = "retail_order_management";
const retail = db.getSiblingDB(dbName);
retail.dropDatabase();

retail.customers_raw.insertMany([
  { customer_id: "C001", name: "Aarav Mehta", email: "aarav@example.com", phone: "98765 43210", city: "Delhi", created_at: "2025-11-10" },
  { customer_id: "C002", name: "Diya Sharma", email: "diya@example.com", phone: "+91 98765-43211", city: "Gurugram", created_at: "2025-11-12" },
  { customer_id: "C003", name: "Kabir Rao", phone: "9876543212", city: "Mumbai", created_at: "2025-11-15" },
  { customer_id: "C004", name: "Meera Iyer", email: "meera@example.com", phone: "09876543213", city: "Bengaluru", created_at: "2025-11-18" },
  { customer_id: "C005", name: "Diya Sharma Duplicate", email: "DIYA@example.com ", phone: "9876543211", city: "Gurugram", created_at: "2025-11-12" }
]);

retail.products_raw.insertMany([
  { product_id: "P001", name: "Wireless Mouse", category: "Electronics", unit_price: 799, stock_qty: 42, active: true },
  { product_id: "P002", name: "Desk Lamp", category: "home and kitchen", unit_price: "1299.50", stock_qty: 18, active: true },
  { product_id: "P003", name: "Cotton T-Shirt", category: " FASHION ", unit_price: "599", stock_qty: 65, active: true },
  { product_id: "P004", name: "Bluetooth Speaker", category: "electronics", unit_price: 1899, stock_qty: 0, active: false }
]);

retail.orders_raw.insertMany([
  { order_id: "O1001", customer_id: "C001", order_date: "2026-01-15T10:30:00Z", status: "delivered", currency: "INR",
    items: [{ product_id: "P001", product_name: "Wireless Mouse", unit_price: 799, quantity: 2 }] },
  { order_id: "O1002", customer_id: "C002", order_date: "2026-01-17T12:15:00Z", status: "Processing ", currency: "INR",
    items: [{ product_id: "P002", product_name: "Desk Lamp", unit_price: 1299.5, quantity: 1 }, { product_id: "P003", product_name: "Cotton T-Shirt", unit_price: 599, quantity: -2 }] },
  { order_id: "O1003", customer_id: "C003", order_date: "not-a-date", status: "Placed", currency: "INR",
    items: [{ product_id: "P003", product_name: "Cotton T-Shirt", unit_price: 599, quantity: 1 }] },
  { order_id: "O1004", customer_id: "C004", order_date: "2026-01-20T09:00:00Z", status: "shipped", currency: "INR",
    items: [{ product_id: "P004", product_name: "Bluetooth Speaker", unit_price: 1899, quantity: 1 }] }
]);

retail.payments_raw.insertMany([
  { payment_id: "PAY5001", order_id: "O1001", amount: 1598, method: "upi", status: "successful", paid_at: "2026-01-15T10:31:00Z" },
  { payment_id: "PAY5002", order_id: "O1002", amount: 1299.5, method: "Card", status: "Pending", paid_at: null },
  { payment_id: "PAY5003", order_id: "O1004", amount: 1899, method: "Net Banking", status: "successful", paid_at: "2026-01-20T09:05:00Z" },
  { payment_id: "PAY5004", order_id: "O9999", amount: 250, method: "UPI", status: "Failed", paid_at: "2026-01-21T11:00:00Z" },
  { payment_id: "PAY5005", order_id: "O1001", amount: 1598, method: "UPI", status: "Failed", paid_at: "2026-01-15T10:32:00Z" }
]);

print("Seed complete. Raw counts:");
["customers_raw", "products_raw", "orders_raw", "payments_raw"].forEach(c =>
  print(c + ": " + retail.getCollection(c).countDocuments())
);
