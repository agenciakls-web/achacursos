import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getProductCategories } from '@/lib/catalog'

export default async function ProdutosTags() {
    let categories

    try {
        categories = await getProductCategories()
    } catch {
        return null
    }

    if (categories.length === 0) return null

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-labelledby="course-categories-heading">
            <h2 id="course-categories-heading" className="mb-3 text-sm font-bold text-slate-900">Explore categorias</h2>
            <div className="flex flex-col gap-1">
                {categories.map((category) => (
                    <Link key={category.id} href={`/${category.slug}`} className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-secondary hover:text-primary">
                        {category.title}
                        <ArrowUpRight aria-hidden="true" className="size-4 text-slate-400 transition-colors group-hover:text-primary" />
                    </Link>
                ))}
            </div>
        </section>
    )
}
