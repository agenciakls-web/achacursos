import React, { Suspense } from 'react'
import ProdutosRecentes from '@/app/Parts/cursos/produtosRecentes'
import ProdutosTags from '@/app/Parts/cursos/produtosTags'
import ProdutosPesquisa from '@/app/Parts/cursos/produtosPesquisa'
import ListData from '@/app/Parts/cursos/listData'
import { LoadingCursos, LoadingRecentes, LoadingTags } from '@/app/Parts/Utils/loading'
import BannerTitle from '@/app/Parts/estrutura/BannerTitle'

export const metadata = {
    title: 'Cursos presenciais',
    description: 'Encontre cursos presenciais e experiências de aprendizado na sua região.',
}

export default function Page(props: any) {
    return (
        <>
            <BannerTitle Title="Cursos presenciais" Description="Aprenda na prática com experiências presenciais e novas conexões." />
            <div className="grid gap-8 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)]">
                <aside className="flex flex-col gap-6" aria-label="Filtros e cursos recentes">
                    <Suspense fallback={<LoadingRecentes />}><ProdutosPesquisa /></Suspense>
                    <Suspense fallback={<LoadingRecentes />}><ProdutosRecentes /></Suspense>
                    <Suspense fallback={<LoadingTags />}><ProdutosTags /></Suspense>
                </aside>
                <div className="min-w-0">
                    <Suspense fallback={<LoadingCursos />}><ListData {...props} categorySlug="presenciais" /></Suspense>
                </div>
            </div>
        </>
    )
}
