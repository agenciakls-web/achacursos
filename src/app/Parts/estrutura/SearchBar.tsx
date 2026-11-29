import { useId } from 'react'
import { Search } from 'lucide-react'

export default function SearchBar() {
    const searchId = useId()

    return (
        <form method="get" action="/cursos" role="search" className="relative w-full">
            <label htmlFor={searchId} className="sr-only">Buscar cursos</label>
            <input
                id={searchId}
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-5 pr-16 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                name="s"
                placeholder="O que você quer aprender?"
                type="search"
            />
            <button
                type="submit"
                aria-label="Buscar no catálogo"
                className="absolute right-2.5 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
                <Search aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
            </button>
        </form>
    )
}
