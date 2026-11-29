import { NextResponse } from 'next/server'
import { getCatalogProducts } from '@/lib/catalog'

export async function GET(request: Request) {
    const search = new URL(request.url).searchParams.get('s')?.trim().slice(0, 80) ?? ''

    if (search.length < 2) return NextResponse.json({ products: [] })

    try {
        const result = await getCatalogProducts({ search, pageSize: 5 })
        const products = result.products.map((product) => ({
            id: product.id,
            title: product.title,
            slug: product.slug,
            categoryTitle: product.category.title,
        }))

        return NextResponse.json({ products })
    } catch {
        return NextResponse.json({ error: 'Não foi possível carregar sugestões.' }, { status: 500 })
    }
}
