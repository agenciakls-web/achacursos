'use client'

import { useEffect, useId, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import useSWR from 'swr'
import { ArrowUpRight, Search } from 'lucide-react'

type SearchSuggestion = {
    id: number
    title: string
    slug: string
    categoryTitle: string
}

type SearchBarProps = {
    variant?: 'header' | 'compact'
    initialQuery?: string
}

async function fetchSuggestions(url: string): Promise<SearchSuggestion[]> {
    const response = await fetch(url)
    if (!response.ok) throw new Error('Não foi possível carregar sugestões.')
    const result = await response.json() as { products: SearchSuggestion[] }
    return result.products
}

export default function SearchBar({ variant = 'header', initialQuery = '' }: SearchBarProps) {
    const searchId = useId()
    const suggestionsId = useId()
    const router = useRouter()
    const [query, setQuery] = useState(initialQuery)
    const [debouncedQuery, setDebouncedQuery] = useState(initialQuery.trim())
    const [isFocused, setIsFocused] = useState(false)
    const compact = variant === 'compact'
    const normalizedQuery = query.trim()

    useEffect(() => {
        const timeout = window.setTimeout(() => setDebouncedQuery(query.trim()), 250)
        return () => window.clearTimeout(timeout)
    }, [query])

    const showSuggestions = isFocused && normalizedQuery.length >= 2 && normalizedQuery === debouncedQuery
    const suggestionsKey = showSuggestions
        ? `/api/search/suggestions?s=${encodeURIComponent(normalizedQuery)}`
        : null
    const { data: suggestions = [], isLoading, error } = useSWR(suggestionsKey, fetchSuggestions, {
        revalidateOnFocus: false,
        dedupingInterval: 1500,
    })

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (!normalizedQuery) return
        setIsFocused(false)
        router.push(`/pesquisa?s=${encodeURIComponent(normalizedQuery)}`)
    }

    return (
        <div
            className="relative w-full"
            onBlur={(event) => {
                const nextTarget = event.relatedTarget
                if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) setIsFocused(false)
            }}
        >
            <form
                method="get"
                action="/pesquisa"
                role="search"
                onSubmit={handleSubmit}
                className={compact ? 'flex gap-2' : 'relative w-full'}
            >
                <label htmlFor={searchId} className="sr-only">Buscar cursos em todas as categorias</label>
                <input
                    id={searchId}
                    className={compact
                        ? 'min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10'
                        : 'w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-5 pr-16 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10'}
                    name="s"
                    placeholder={compact ? 'Ex.: marketing digital' : 'O que você quer aprender?'}
                    type="search"
                    value={query}
                    maxLength={80}
                    autoComplete="off"
                    onChange={(event) => setQuery(event.target.value)}
                    onFocus={() => setIsFocused(true)}
                    aria-controls={showSuggestions ? suggestionsId : undefined}
                />
                <button
                    type="submit"
                    aria-label={compact ? 'Pesquisar em todas as categorias' : 'Buscar no catálogo'}
                    className={compact
                        ? 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
                        : 'absolute right-2.5 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'}
                >
                    <Search aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
                </button>
            </form>

            {showSuggestions && (
                <section
                    id={suggestionsId}
                    aria-label="Sugestões de cursos"
                    className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
                >
                    <p className="px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-500">Sugestões de cursos</p>
                    {isLoading && <p role="status" className="px-3 py-3 text-sm text-slate-500">Buscando cursos...</p>}
                    {error && <p role="status" className="px-3 py-3 text-sm text-slate-500">Não foi possível carregar sugestões agora.</p>}
                    {!isLoading && !error && suggestions.length === 0 && (
                        <p role="status" className="px-3 py-3 text-sm text-slate-500">Nenhum curso encontrado.</p>
                    )}
                    {!error && suggestions.length > 0 && (
                        <ul className="divide-y divide-slate-100">
                            {suggestions.map((suggestion) => (
                                <li key={suggestion.id}>
                                    <Link
                                        href={`/curso/${suggestion.slug}`}
                                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    >
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-sm font-semibold text-slate-900">{suggestion.title}</span>
                                            <span className="mt-0.5 block text-xs text-slate-500">{suggestion.categoryTitle}</span>
                                        </span>
                                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                    <Link
                        href={`/pesquisa?s=${encodeURIComponent(normalizedQuery)}`}
                        className="mt-1 flex items-center justify-between gap-3 rounded-xl border-t border-slate-100 px-3 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        Ver todos os resultados
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                    </Link>
                </section>
            )}
        </div>
    )
}
