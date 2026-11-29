import { unstable_noStore as noStore } from 'next/cache'
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm'
import { db } from '@/lib/db'
import { productCategories, products } from '@/lib/db/schema'

export type ProductCatalogItem = {
    id: number
    categorySlug: string
    title: string
    slug: string
    subtitle: string
    description: string
    image: string
    price: string
    priceDiscount: string
    productUrl: string | null
    featured: boolean
    isExample: boolean
    createdAt: Date
    category: {
        title: string
        slug: string
        description: string
    }
}

export type CatalogQueryOptions = {
    categorySlug?: string
    productSlug?: string
    search?: string
    page?: number
    pageSize?: number
    featuredOnly?: boolean
    sort?: 'featured' | 'recent'
}

const productSelection = {
    id: products.id,
    categorySlug: products.categorySlug,
    title: products.title,
    slug: products.slug,
    subtitle: products.subtitle,
    description: products.description,
    image: products.image,
    price: products.price,
    priceDiscount: products.priceDiscount,
    productUrl: products.productUrl,
    featured: products.featured,
    isExample: products.isExample,
    createdAt: products.createdAt,
    categoryTitle: productCategories.title,
    categoryDescription: productCategories.description,
}

export async function getProductCategories() {
    noStore()

    return db
        .select({
            id: productCategories.id,
            title: productCategories.title,
            slug: productCategories.slug,
            description: productCategories.description,
            sortOrder: productCategories.sortOrder,
        })
        .from(productCategories)
        .orderBy(asc(productCategories.sortOrder), asc(productCategories.title))
}

export async function getCatalogProducts(options: CatalogQueryOptions = {}) {
    noStore()

    const page = Math.max(1, Math.floor(options.page ?? 1))
    const pageSize = Math.max(1, Math.min(24, Math.floor(options.pageSize ?? 12)))
    const conditions = [eq(products.active, true)]

    if (options.categorySlug) conditions.push(eq(products.categorySlug, options.categorySlug))
    if (options.productSlug) conditions.push(eq(products.slug, options.productSlug))
    if (options.featuredOnly) conditions.push(eq(products.featured, true))

    const search = options.search?.trim()
    if (search) {
        const escapedSearch = search.replace(/[\\%_]/g, (character) => `\\${character}`)
        const searchCondition = or(
            ilike(products.title, `%${escapedSearch}%`),
            ilike(products.subtitle, `%${escapedSearch}%`),
            ilike(products.description, `%${escapedSearch}%`),
        )
        if (searchCondition) conditions.push(searchCondition)
    }

    const where = and(...conditions)
    const query = db
        .select(productSelection)
        .from(products)
        .innerJoin(productCategories, eq(products.categorySlug, productCategories.slug))
        .where(where)

    const rowsPromise = options.sort === 'recent'
        ? query.orderBy(desc(products.createdAt), desc(products.id)).limit(pageSize).offset((page - 1) * pageSize)
        : query.orderBy(desc(products.featured), desc(products.createdAt), desc(products.id)).limit(pageSize).offset((page - 1) * pageSize)

    const [rows, totalRows] = await Promise.all([
        rowsPromise,
        db
            .select({ total: count() })
            .from(products)
            .innerJoin(productCategories, eq(products.categorySlug, productCategories.slug))
            .where(where),
    ])

    const catalogProducts: ProductCatalogItem[] = rows.map(({ categoryTitle, categoryDescription, ...product }) => ({
        ...product,
        price: String(product.price),
        priceDiscount: String(product.priceDiscount),
        category: {
            title: categoryTitle,
            slug: product.categorySlug,
            description: categoryDescription,
        },
    }))

    return {
        products: catalogProducts,
        countTotal: Number(totalRows[0]?.total ?? 0),
        pageCurrent: page,
        quantityPerPage: pageSize,
    }
}

export async function getFeaturedProducts(limit = 5) {
    const result = await getCatalogProducts({ featuredOnly: true, pageSize: limit })
    return result.products
}

export async function getRecentProducts(limit = 4) {
    const result = await getCatalogProducts({ pageSize: limit, sort: 'recent' })
    return result.products
}

export async function getProductBySlug(slug: string) {
    const result = await getCatalogProducts({ productSlug: slug, pageSize: 1 })
    return result.products[0] ?? null
}
