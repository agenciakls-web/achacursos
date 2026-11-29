import Link from 'next/link'

const categories = [
    { title: 'Cursos online', description: 'Aprenda de qualquer lugar', href: '/cursos', image: 'bg-categoria-1' },
    { title: 'E-books', description: 'Conhecimento para levar', href: '/ebooks', image: 'bg-categoria-2' },
    { title: 'Presenciais', description: 'Experiências na prática', href: '/presenciais', image: 'bg-categoria-3' },
    { title: 'Faculdade', description: 'Sua formação começa aqui', href: '/faculdade', image: 'bg-categoria-4' },
]

export default function Categorias() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:py-10" id="categorias" aria-labelledby="categories-heading">
            <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Escolha seu caminho</p>
                    <h2 id="categories-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Aprenda do seu jeito</h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-muted-foreground">Explore diferentes formatos e encontre o que combina com seus objetivos.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {categories.map((category) => (
                    <Link
                        key={category.href}
                        href={category.href}
                        className={`group relative flex min-h-40 overflow-hidden rounded-2xl bg-cover bg-center p-4 text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:min-h-56 sm:rounded-3xl sm:p-6 ${category.image}`}
                    >
                        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-slate-950/10 transition-colors group-hover:from-slate-950/90" />
                        <span className="relative mt-auto">
                            <span className="block text-sm font-bold uppercase tracking-wide sm:text-lg">{category.title}</span>
                            <span className="mt-1 hidden text-xs text-white/80 sm:block">{category.description}</span>
                        </span>
                        <span aria-hidden="true" className="relative ml-auto mt-auto text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                    </Link>
                ))}
            </div>
        </section>
    )
}
