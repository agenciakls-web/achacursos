import Link from 'next/link'
import { ArrowUpRight, BookOpen, Briefcase, GraduationCap, MapPin, MonitorPlay, type LucideIcon } from 'lucide-react'
import { getProductCategories } from '@/lib/catalog'

const categoryIcons: Record<string, LucideIcon> = {
    cursos: MonitorPlay,
    presenciais: MapPin,
    ebooks: BookOpen,
    faculdade: GraduationCap,
    profissao: Briefcase,
}

export default async function Categorias() {
    const categories = await getProductCategories()

    return (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12" id="categorias" aria-labelledby="categories-heading">
            <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Encontre seu formato</p>
                    <h2 id="categories-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Aprenda do seu jeito</h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-muted-foreground">Explore as opções e escolha a formação que combina com seus próximos passos.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-5">
                {categories.map((category) => {
                    const Icon = categoryIcons[category.slug] ?? BookOpen

                    return (
                        <Link
                            key={category.id}
                            href={`/${category.slug}`}
                            className="group flex min-h-44 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:min-h-48 sm:rounded-3xl sm:p-6"
                        >
                            <span className="flex items-start justify-between gap-3">
                                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                    <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                                </span>
                                <ArrowUpRight aria-hidden="true" className="size-5 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                            </span>
                            <span className="mt-auto pt-6">
                                <span className="block text-base font-bold text-slate-900">{category.title}</span>
                                <span className="mt-1 block text-sm leading-5 text-muted-foreground">{category.description}</span>
                            </span>
                        </Link>
                    )
                })}
            </div>
        </section>
    )
}
