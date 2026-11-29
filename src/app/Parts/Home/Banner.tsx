import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Banner() {
    return (
        <section id="banner" className="mx-auto max-w-7xl px-4 pb-8 pt-8 sm:px-6 md:pb-10 md:pt-8">
            <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_-48px_rgba(15,53,79,0.35)] md:grid-cols-[1.08fr_0.92fr] lg:grid-cols-[0.92fr_1.08fr]">
                <div className="flex flex-col items-start justify-center px-6 py-10 sm:px-10 md:px-8 md:py-10 lg:px-14 lg:py-14">
                    <span className="mb-5 inline-flex items-center rounded-full bg-secondary px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                        Aprenda no seu ritmo
                    </span>
                    <h1 className="max-w-xl text-4xl font-bold leading-[1.16] tracking-tight text-slate-950 sm:text-5xl md:text-4xl lg:text-[3.25rem] lg:leading-[1.22]">
                        Aprenda hoje. <span className="text-primary">Abra novos caminhos.</span>
                    </h1>
                    <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg md:text-base lg:text-lg">
                        Cursos, e-books e formações para transformar seus próximos passos em novas possibilidades.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link href="/cursos" className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                            Explorar cursos <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                        <Link href="#categorias" className="rounded-full px-5 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                            Ver categorias
                        </Link>
                    </div>
                    <p className="mt-6 text-xs font-medium text-slate-500">Online · Presencial · E-books · Faculdade</p>
                </div>
                <div className="relative min-h-[280px] overflow-hidden bg-slate-100 sm:min-h-[360px] md:min-h-[380px] lg:min-h-[460px]">
                    <Image
                        src="/img/banner-learning.png"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 54vw"
                        alt="Estudante aprendendo com um notebook em um espaço iluminado"
                        className="object-cover object-right"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 rounded-2xl border border-white/50 bg-white/90 px-4 py-3 shadow-xl backdrop-blur sm:bottom-7 sm:left-7">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Aprender transforma</p>
                        <p className="mt-1 text-sm font-medium text-slate-700">Escolha onde quer chegar.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
