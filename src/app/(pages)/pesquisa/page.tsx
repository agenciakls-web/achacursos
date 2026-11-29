import { Suspense } from 'react'
import BannerTitle from '@/app/Parts/estrutura/BannerTitle'
import ListData from '@/app/Parts/cursos/listData'
import { LoadingCursos } from '@/app/Parts/Utils/loading'
import type { SearchParams } from '@/app/Parts/Types/searchParams'

export const metadata = {
    title: 'Pesquisa | Acha Cursos',
    description: 'Encontre cursos, e-books e formações em todas as categorias.',
}

export default async function PesquisaPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
    const resolvedSearchParams = await searchParams
    const query = (resolvedSearchParams.s ?? '').trim().slice(0, 80)

    return (
        <>
            <BannerTitle
                Title="Resultados da pesquisa"
                Description={query
                    ? `Resultados para “${query}” em todas as categorias.`
                    : 'Pesquise cursos, e-books e formações presenciais em todas as categorias.'}
            />
            {query ? (
                <Suspense fallback={<LoadingCursos />}>
                    <ListData
                        searchParams={Promise.resolve({ ...resolvedSearchParams, s: query })}
                        basePath="/pesquisa"
                    />
                </Suspense>
            ) : (
                <section role="status" className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
                    <h2 className="text-lg font-bold text-slate-900">Pesquise em todo o catálogo</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Digite o nome de um curso para ver resultados de todas as categorias.</p>
                </section>
            )}
        </>
    )
}
