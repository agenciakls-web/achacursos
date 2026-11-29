import Image from 'next/image'
import Link from 'next/link'

export default function ProductHighlight({ content }: { content: any }) {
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
                alt={content.title || 'Imagem do curso em destaque'}
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
            <span className="relative mt-auto flex w-full items-end justify-between gap-4 p-5 text-white sm:p-6">
                <span>
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-white/75">Curso em destaque</span>
                    <span className="block line-clamp-2 text-lg font-bold leading-snug sm:text-xl">{content.title}</span>
                    <span className="mt-2 block text-sm font-semibold text-white/90">R$ {content.price}</span>
                </span>
                <span aria-hidden="true" className="mb-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-lg backdrop-blur transition-transform group-hover:translate-x-1">→</span>
            </span>
        </Link>
    )
}
