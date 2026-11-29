'use client'

import { useSearchParams } from 'next/navigation'
import SearchBar from '@/app/Parts/estrutura/SearchBar'

export default function ProdutosPesquisa() {
    const searchParams = useSearchParams()
    const search = searchParams.get('s') ?? ''

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-labelledby="course-search-heading">
            <h2 id="course-search-heading" className="mb-3 text-sm font-bold text-slate-900">Pesquisar em todas as categorias</h2>
            <SearchBar key={search} variant="compact" initialQuery={search} />
        </section>
    )
}
