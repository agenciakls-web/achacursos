import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ProductCatalogItem } from '@/lib/catalog'
import { formatCurrency, getDisplayPrice } from '@/lib/formatCurrency'

export default function ProductHighlight({ content }: { content: ProductCatalogItem }) {
    return (
        <Link
            href={`/curso/${content.slug}`}
            className="group relative flex min-h-[280px] overflow-hidden rounded-2xl bg-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:min-h-[340px]"
        >
            <Image
                src={`/img/${content.image}`}
                width={720}
                height={560}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt={content.title || 'Imagem da formação em destaque'}
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
            {content.isExample && <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-800">Exemplo</span>}
            <span className="relative mt-auto flex w-full items-end justify-between gap-4 p-5 text-white sm:p-6">
                <span>
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-white/75">{content.category.title}</span>
                    <span className="block line-clamp-2 text-lg font-bold leading-snug sm:text-xl">{content.title}</span>
                    <span className="mt-2 block text-sm font-semibold text-white/90">{formatCurrency(getDisplayPrice(content.price, content.priceDiscount))}</span>
                </span>
                <span aria-hidden="true" className="mb-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur transition-transform group-hover:translate-x-1">
                    <ArrowRight className="size-5" />
                </span>
            </span>
        </Link>
    )
}
