// import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";

// export const cart = pgTable("cart", {
//   id: serial("id").primaryKey(),
//   productId: text("product_id").notNull(), // sanity product _id
//   quantity: integer("quantity").notNull().default(1),
// });

// src/lib/schema.ts
import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";

// Cart Table
export const cartTable = pgTable("cart", {
  id: serial("id").primaryKey(),
  productId: text("product_id").notNull(), // sanity ka _id yaha store hoga
  productName: text("product_name").notNull(),
  price: integer("price").notNull(),
  quantity: integer("quantity").default(1).notNull(),
});












// import { pgTable, serial, varchar, integer } from "drizzle-orm/pg-core";

// export const cart = pgTable("cart", {
//   id: serial("id").primaryKey(),
//   sanityId: varchar("sanity_id", { length: 255 }).notNull(),
//   title: varchar("title", { length: 255 }).notNull(),
//   price: integer("price").notNull(),
//   quantity: integer("quantity").notNull().default(1),
// });
