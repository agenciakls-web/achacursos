import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getRecentProducts } from '@/lib/catalog'

export async function ProductRecents() {
    let products

    try {
        products = await getRecentProducts(3)
    } catch {
        return null
    }

    if (products.length === 0) return null

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-labelledby="recent-products-heading">
            <h2 id="recent-products-heading" className="mb-3 text-sm font-bold text-slate-900">Adicionados recentemente</h2>
            <div className="flex flex-col gap-3">
                {products.map((product) => (
                    <Link key={product.id} href={`/curso/${product.slug}`} className="group flex overflow-hidden rounded-xl border border-slate-100 bg-white transition-colors hover:border-primary/20 hover:bg-slate-50">
                        <Image className="h-20 w-20 shrink-0 object-cover" alt={product.title || 'Imagem do produto'} width={160} height={160} src={`/img/${product.image}`} />
                        <span className="flex min-w-0 flex-1 flex-col justify-center p-3">
                            <span className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800 transition-colors group-hover:text-primary">{product.title}</span>
                            <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent">Ver detalhes <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" /></span>
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    )
}
