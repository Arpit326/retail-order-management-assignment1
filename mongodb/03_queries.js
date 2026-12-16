// Run after 01_setup_and_seed.js and 02_clean_and_validate.js
const retail = db.getSiblingDB("retail_order_management");

print("\n1. Orders in Delivered status");
printjson(retail.orders.find({ status: "Delivered" }, { _id: 0, order_id: 1, customer_id: 1, order_date: 1 }).toArray());

print("\n2. Product catalogue sorted by price (descending)");
printjson(retail.products.find({}, { _id: 0, product_id: 1, name: 1, category: 1, unit_price: 1 })
  .sort({ unit_price: -1 }).toArray());

print("\n3. Count orders by fulfilment status");
printjson(retail.orders.aggregate([
  { $group: { _id: "$status", order_count: { $sum: 1 } } },
  { $sort: { order_count: -1, _id: 1 } }
]).toArray());

print("\n4. Total order value for each order (sum of embedded line items)");
printjson(retail.orders.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$order_id", order_value: { $sum: { $multiply: ["$items.unit_price", "$items.quantity"] } } } },
  { $sort: { order_value: -1 } }
]).toArray());

print("\n5. Relationship-aware order listing with customer name");
printjson(retail.orders.aggregate([
  { $lookup: { from: "customers", localField: "customer_id", foreignField: "customer_id", as: "customer" } },
  { $unwind: "$customer" },
  { $project: { _id: 0, order_id: 1, status: 1, customer_name: "$customer.name", city: "$customer.city" } },
  { $sort: { order_id: 1 } }
]).toArray());

print("\n6. Successful payments joined to order details");
printjson(retail.payments.aggregate([
  { $match: { status: "Successful" } },
  { $lookup: { from: "orders", localField: "order_id", foreignField: "order_id", as: "order" } },
  { $unwind: "$order" },
  { $project: { _id: 0, payment_id: 1, amount: 1, method: 1, order_id: "$order.order_id", order_status: "$order.status" } }
]).toArray());

print("\n7. Product demand: total units sold by product");
printjson(retail.orders.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$items.product_id", product_name: { $first: "$items.product_name" }, units_sold: { $sum: "$items.quantity" } } },
  { $sort: { units_sold: -1 } }
]).toArray());

print("\n8. Basic collection counts");
["customers", "products", "orders", "payments"].forEach(c =>
  print(c + ": " + retail.getCollection(c).countDocuments())
);
