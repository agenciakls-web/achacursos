import Image from 'next/image'
import { Tag } from 'lucide-react'
import type { ProductCatalogItem } from '@/lib/catalog'
import { formatCurrency, getDisplayPrice } from '@/lib/formatCurrency'
import ContentLinks from '@/app/Parts/dados/contentLinks'

export default function ProductSingleContent({ data }: { data: ProductCatalogItem }) {
    const displayPrice = getDisplayPrice(data.price, data.priceDiscount)
    const hasDiscount = Number(data.priceDiscount) > 0 && Number(data.priceDiscount) < Number(data.price)
    let safeProductUrl: string | null = null

    if (data.productUrl) {
        try {
            const productUrl = new URL(data.productUrl)
            if (productUrl.protocol === 'https:' || productUrl.protocol === 'http:') safeProductUrl = productUrl.toString()
        } catch {
            safeProductUrl = null
        }
    }

    return (
        <article>
            <header className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                        <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-primary">
                            <Tag aria-hidden="true" className="size-4" /> {data.category.title}
                        </p>
                        {data.isExample && <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">Produto de exemplo</span>}
                    </div>
                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">{data.title}</h1>
                    <p className="mt-3 text-base leading-7 text-muted-foreground sm:text-lg">{data.subtitle}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                    <p className="text-sm font-medium text-muted-foreground">Precisa de ajuda?</p>
                    <a href={ContentLinks.whatsappForCourse(data.title)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-primary/20 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-secondary">Fale conosco</a>
                </div>
            </header>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)] lg:gap-8">
                <div className="min-w-0">
                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                        <Image src={`/img/${data.image}`} width={1080} height={680} alt={data.title || 'Imagem da formação'} className="aspect-[16/9] w-full object-cover" />
                    </div>
                    <section className="mt-7 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7" aria-labelledby="course-description-heading">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Detalhes da formação</p>
                        <h2 id="course-description-heading" className="mt-2 text-2xl font-bold text-slate-950">Sobre o produto</h2>
                        <div className="mt-4 whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">{data.description}</div>
                    </section>
                </div>

                <aside className="flex flex-col gap-5 lg:sticky lg:top-36">
                    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" aria-labelledby="course-price-heading">
                        <div className="bg-slate-950 px-6 py-5 text-white">
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/65">Seu próximo passo</p>
                            <h2 id="course-price-heading" className="mt-2 text-xl font-bold leading-snug">{data.title}</h2>
                        </div>
                        <div className="p-6">
                            {hasDiscount && <p className="text-sm text-muted-foreground">De <del>{formatCurrency(data.price)}</del></p>}
                            <p className="mt-1 text-3xl font-bold text-primary">{formatCurrency(displayPrice)}</p>
                            {data.isExample && <p className="mt-2 text-xs leading-5 text-muted-foreground">Este é um produto de demonstração cadastrado no catálogo.</p>}
                            <div className="mt-5">
                                {safeProductUrl ? (
                                    <a href={safeProductUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">Ver oferta</a>
                                ) : (
                                    <a href={ContentLinks.whatsappForCourse(data.title)} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">Fale com a equipe</a>
                                )}
                            </div>
                        </div>
                    </section>
                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" aria-labelledby="course-info-heading">
                        <h2 id="course-info-heading" className="text-lg font-bold text-slate-950">Informações</h2>
                        <dl className="mt-4 flex flex-col gap-3 text-sm">
                            <div className="flex flex-col gap-1 border-b border-slate-100 pb-3">
                                <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Categoria</dt>
                                <dd className="font-medium text-slate-800">{data.category.title}</dd>
                            </div>
                            {data.isExample && <div className="flex flex-col gap-1"><dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Tipo de cadastro</dt><dd className="font-medium text-slate-800">Demonstração</dd></div>}
                        </dl>
                    </section>
                </aside>
            </div>
        </article>
    )
}
