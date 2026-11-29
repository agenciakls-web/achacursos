import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTag } from '@fortawesome/free-solid-svg-icons'

export default function ProductSingleContent({ data }: any) {
    return (
        <article>
            <header className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                    <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-primary">
                        <FontAwesomeIcon icon={faTag} /> {data.category?.title}
                    </p>
                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">{data.title}</h1>
                    <p className="mt-3 text-base leading-7 text-muted-foreground sm:text-lg">{data.subtitle}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                    <p className="text-sm font-medium text-muted-foreground">Precisa de ajuda?</p>
                    <Link href="/contato" className="inline-flex items-center justify-center rounded-full border border-primary/20 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-secondary">Fale conosco</Link>
                </div>
            </header>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)] lg:gap-8">
                <div className="min-w-0">
                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                        <Image src={`/img/${data.image}`} width={1080} height={680} alt={data.title || 'Imagem do curso'} className="aspect-[16/9] w-full object-cover" />
                    </div>
                    <section className="mt-7 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7" aria-labelledby="course-description-heading">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Detalhes da formação</p>
                        <h2 id="course-description-heading" className="mt-2 text-2xl font-bold text-slate-950">Sobre o curso</h2>
                        <div className="mt-4 whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">{data.description}</div>
                    </section>
                    {data.video && (
                        <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7" aria-labelledby="course-video-heading">
                            <h2 id="course-video-heading" className="mb-4 text-2xl font-bold text-slate-950">Conheça o curso</h2>
                            <iframe className="aspect-video w-full rounded-2xl" src={`https://www.youtube.com/embed/${data.video}`} title={`Vídeo de apresentação: ${data.title}`} allowFullScreen />
                        </section>
                    )}
                </div>

                <aside className="flex flex-col gap-5 lg:sticky lg:top-36">
                    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" aria-labelledby="course-price-heading">
                        <div className="bg-slate-950 px-6 py-5 text-white">
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/65">Invista no seu próximo passo</p>
                            <h2 id="course-price-heading" className="mt-2 text-xl font-bold leading-snug">{data.title}</h2>
                        </div>
                        <div className="p-6">
                            {data.price && <p className="text-sm text-muted-foreground">De <del>R$ {data.price}</del></p>}
                            <p className="mt-1 text-3xl font-bold text-primary">R$ {data.price_discount}</p>
                            <div className="mt-5 flex flex-col gap-3">
                                <button type="button" className="inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-accent/90">Conhecer o curso</button>
                                <button type="button" className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">Comprar</button>
                            </div>
                        </div>
                    </section>
                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" aria-labelledby="course-info-heading">
                        <h2 id="course-info-heading" className="text-lg font-bold text-slate-950">Informações</h2>
                        <dl className="mt-4 flex flex-col gap-3 text-sm">
                            <div className="flex flex-col gap-1 border-b border-slate-100 pb-3">
                                <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Categoria</dt>
                                <dd className="font-medium text-slate-800">{data.category?.title || '—'}</dd>
                            </div>
                            {data.tag?.title && <div className="flex flex-col gap-1 border-b border-slate-100 pb-3"><dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Tema</dt><dd className="font-medium text-slate-800">{data.tag.title}</dd></div>}
                            {data.sector?.title && <div className="flex flex-col gap-1"><dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Modalidade</dt><dd className="font-medium text-slate-800">{data.sector.title}</dd></div>}
                        </dl>
                    </section>
                </aside>
            </div>
        </article>
    )
}
