import React, { Suspense } from 'react'
import ProdutosRecentes from '@/app/Parts/cursos/produtosRecentes'
import ProdutosTags from '@/app/Parts/cursos/produtosTags'
import ProdutosPesquisa from '@/app/Parts/cursos/produtosPesquisa'
import ListData from '@/app/Parts/cursos/listData'
import { LoadingCursos, LoadingRecentes, LoadingTags } from '@/app/Parts/Utils/loading'
import { Params, SearchParams } from '@/app/Parts/Types/searchParams'
import BannerTitle from '@/app/Parts/estrutura/BannerTitle'

export const metadata = {
    title: 'Cursos online',
    description: 'Encontre cursos online para desenvolver novas habilidades e avançar na carreira.',
}

export default function Page({ params, searchParams }: { params: Promise<Params>, searchParams: Promise<SearchParams> }) {
    return (
        <>
            <BannerTitle Title="Cursos online" Description="Encontre uma formação que combine com seus objetivos e aprenda no seu próprio ritmo." />
            <div className="grid gap-8 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)]">
                <aside className="flex flex-col gap-6" aria-label="Filtros e cursos recentes">
                    <Suspense fallback={<LoadingRecentes />}><ProdutosPesquisa /></Suspense>
                    <Suspense fallback={<LoadingRecentes />}><ProdutosRecentes /></Suspense>
                    <Suspense fallback={<LoadingTags />}><ProdutosTags /></Suspense>
                </aside>
                <div className="min-w-0">
                    <Suspense fallback={<LoadingCursos />}>
                        <ListData params={params} searchParams={searchParams} />
                    </Suspense>
                </div>
            </div>
        </>
    )
}
