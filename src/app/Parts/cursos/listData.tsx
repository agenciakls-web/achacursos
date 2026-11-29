
import ProductList from '@/app/Parts/Components/ProductList';
import PaginationElement from '@/app/Parts/Utils/Pagination';
import ContentArtigos from '@/app/Parts/dados/contentArquivos';
import { Params, SearchParams } from '../Types/searchParams';

export default async function ListData({ params, searchParams }: { params: Promise<Params>, searchParams: Promise<SearchParams> }) {
    let data: any

    try {
        const response = await ContentArtigos({ params, searchParams })
        data = response?.data
    } catch {
        return (
            <div role="status" className="col-span-full rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
                <h2 className="text-lg font-bold text-slate-900">Não foi possível carregar os cursos</h2>
                <p className="mt-2 text-sm text-muted-foreground">Tente novamente em instantes.</p>
            </div>
        )
    }

    const courses = Array.isArray(data?.courses) ? data.courses : []
    const { countTotal = 0, pageCurrent = 1, quantityPerPage = 12 } = data ?? {}

    if (courses.length === 0) {
        return (
            <div role="status" className="col-span-full rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
                <h2 className="text-lg font-bold text-slate-900">Nenhum curso encontrado</h2>
                <p className="mt-2 text-sm text-muted-foreground">Tente ajustar os filtros ou volte em outro momento.</p>
            </div>
        )
    }

    return (
        <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((curso: any) => <ProductList key={curso.id} content={curso} />)}
            <div className="col-span-full">
                <PaginationElement params={params} countTotal={countTotal} pageCurrent={pageCurrent} quantityPerPage={quantityPerPage} searchParams={searchParams} />
            </div>
        </div>
    )
}
