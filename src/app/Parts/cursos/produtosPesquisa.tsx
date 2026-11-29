'use client'

import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useSearchParams } from 'next/navigation'
import { type ChangeEvent, useState } from 'react'

export default function ProdutosPesquisa() {
    const searchParams = useSearchParams()
    const [search, setSearch] = useState(searchParams.get('s') ?? '')

    const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-labelledby="course-search-heading">
            <h2 id="course-search-heading" className="mb-3 text-sm font-bold text-slate-900">Pesquisar cursos</h2>
            <form action="/pesquisa" method="GET" className="flex gap-2">
                <label htmlFor="sidebar-course-search" className="sr-only">Digite o nome do curso</label>
                <input id="sidebar-course-search" name="s" value={search} onChange={handleSearchChange} type="search" className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10" placeholder="Ex.: marketing digital" />
                <button type="submit" aria-label="Pesquisar cursos" className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                    <FontAwesomeIcon icon={faSearch} />
                </button>
            </form>
        </section>
    )
}
