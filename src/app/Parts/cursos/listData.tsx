
import ProductList from '@/app/Parts/Components/ProductList'
import PaginationElement from '@/app/Parts/Utils/Pagination'
import { getCatalogProducts } from '@/lib/catalog'
import { SearchParams } from '../Types/searchParams'

export default async function ListData({ categorySlug, searchParams, basePath }: { categorySlug?: string; searchParams?: Promise<SearchParams>; basePath?: string }) {
    const resolvedSearchParams = searchParams ? await searchParams : {}
    const requestedPage = Number(resolvedSearchParams.page ?? 1)
    const page = Number.isFinite(requestedPage) && requestedPage > 0 ? Math.floor(requestedPage) : 1

    let data
    try {
        data = await getCatalogProducts({
            categorySlug,
            search: resolvedSearchParams.s,
            page,
            pageSize: 12,
        })
    } catch {
        return (
            <div role="status" className="col-span-full rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
                <h2 className="text-lg font-bold text-slate-900">Não foi possível carregar os produtos</h2>
                <p className="mt-2 text-sm text-muted-foreground">Tente novamente em instantes.</p>
            </div>
        )
    }

    if (data.products.length === 0) {
        return (
            <div role="status" className="col-span-full rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
                <h2 className="text-lg font-bold text-slate-900">Nenhum produto encontrado</h2>
                <p className="mt-2 text-sm text-muted-foreground">Tente ajustar a busca ou explorar outra categoria.</p>
            </div>
        )
    }

    return (
        <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.products.map((product) => <ProductList key={product.id} content={product} />)}
            <div className="col-span-full">
                <PaginationElement
                    basePath={basePath ?? `/${categorySlug ?? 'pesquisa'}`}
                    countTotal={data.countTotal}
                    pageCurrent={data.pageCurrent}
                    quantityPerPage={data.quantityPerPage}
                    searchParams={Promise.resolve(resolvedSearchParams)}
                />
            </div>
        </div>
    )
}
