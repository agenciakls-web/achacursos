import Image from 'next/image'
import Link from 'next/link'

export default function ProductList({ content }: { content: any }) {
    return (
        <article className="h-full p-2">
            <Link
                href={`/curso/${content.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <Image
                        src={`/img/${content.image}`}
                        width={640}
                        height={480}
                        alt={content.title || 'Imagem do curso'}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {content.category?.title && (
                        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-primary shadow-sm backdrop-blur">
                            {content.category.title}
                        </span>
                    )}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">{content.subtitle}</p>
                    <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary sm:text-xl">
                        {content.title}
                    </h3>
                    <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                        <div>
                            <p className="text-xs text-muted-foreground">A partir de</p>
                            <p className="mt-1 text-lg font-bold text-primary">R$ {content.price}</p>
                        </div>
                        <span aria-hidden="true" className="inline-flex size-10 items-center justify-center rounded-full bg-secondary text-lg text-primary transition-transform group-hover:translate-x-1">→</span>
                    </div>
                </div>
            </Link>
        </article>
    )
}
