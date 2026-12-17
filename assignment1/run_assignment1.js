// Assignment 1 runner — execute from the repository root.
// WARNING: the seed script drops and recreates retail_order_management.
print("\n=== ASSIGNMENT 1: SETUP AND SEED ===");
load("assignment1/mongodb/01_setup_and_seed.js");
print("\n=== ASSIGNMENT 1: CLEAN AND VALIDATE ===");
load("assignment1/mongodb/02_clean_and_validate.js");
print("\n=== ASSIGNMENT 1: QUERIES ===");
load("assignment1/mongodb/03_queries.js");
print("\n=== ASSIGNMENT 1 COMPLETE ===");
