import { boolean, integer, numeric, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const productCategories = pgTable('product_categories', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    slug: text('slug').notNull(),
    description: text('description').notNull().default(''),
    sortOrder: integer('sort_order').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const products = pgTable('products', {
    id: serial('id').primaryKey(),
    categorySlug: text('category_slug').notNull(),
    title: text('title').notNull(),
    slug: text('slug').notNull(),
    subtitle: text('subtitle').notNull().default(''),
    description: text('description').notNull().default(''),
    image: text('image').notNull().default('product-1.jpg'),
    price: numeric('price', { precision: 10, scale: 2 }).notNull().default('0'),
    priceDiscount: numeric('price_discount', { precision: 10, scale: 2 }).notNull().default('0'),
    productUrl: text('product_url'),
    featured: boolean('featured').notNull().default(false),
    isExample: boolean('is_example').notNull().default(false),
    active: boolean('active').notNull().default(true),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})
