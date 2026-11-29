import ProductList from '@/app/Parts/Components/ProductList'
import { Suspense } from 'react'
import { LoadingDestaque } from '@/app/Parts/Utils/loading'
import Link from 'next/link'
import { getRecentProducts, type ProductCatalogItem } from '@/lib/catalog'

async function RecentProducts() {
    let products: ProductCatalogItem[]
    let hasError = false

    try {
        products = await getRecentProducts(4)
    } catch {
        hasError = true
        products = []
    }

    if (products.length === 0) {
        return (
            <div role="status" className="rounded-2xl border border-slate-200 bg-white px-6 py-8 text-center">
                <p className="font-semibold text-slate-800">{hasError ? 'Não foi possível carregar os produtos agora.' : 'Nenhum produto disponível no momento.'}</p>
                {hasError && <p className="mt-1 text-sm text-muted-foreground">Tente novamente em instantes.</p>}
            </div>
        )
    }

    return (
        <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => <ProductList key={product.id} content={product} />)}
        </div>
    )
}

export default function Destaques() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14" id="destaque-cursos" aria-labelledby="featured-courses-heading">
            <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Escolhas para você</p>
                    <h2 id="featured-courses-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Para começar agora</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Veja as novidades do catálogo e escolha seu próximo aprendizado.</p>
                </div>
                <Link href="/cursos" className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-secondary sm:self-auto">
                    Ver catálogo <span aria-hidden="true">→</span>
                </Link>
            </div>
            <Suspense fallback={<LoadingDestaque />}>
                <RecentProducts />
            </Suspense>
        </section>
    )
}
