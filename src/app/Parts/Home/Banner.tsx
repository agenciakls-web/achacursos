import Image from 'next/image'
import Link from 'next/link'

export default function Banner() {
    return (
        <section id="banner" className="mx-auto max-w-7xl px-4 pb-8 pt-8 sm:px-6 md:pb-14 md:pt-14">
            <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_-48px_rgba(15,53,79,0.35)] lg:grid-cols-[0.95fr_1.05fr]">
                <div className="flex flex-col items-start justify-center px-6 py-10 sm:px-10 md:px-14 md:py-14">
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                        Acha Cursos <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" /> Aprenda no seu ritmo
                    </span>
                    <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
                        Seu próximo passo começa com <span className="text-primary">um novo aprendizado.</span>
                    </h1>
                    <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
                        Descubra cursos, conteúdos e oportunidades para transformar seus planos em novas possibilidades.
                    </p>
                    <Link href="/cursos" className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                        Encontrar meu curso <span aria-hidden="true">→</span>
                    </Link>
                    <p className="mt-6 text-xs font-medium text-slate-500">Cursos online · E-books · Formação profissional</p>
                </div>
                <div className="relative min-h-[260px] overflow-hidden bg-primary sm:min-h-[360px] lg:min-h-[500px]">
                    <Image
                        src="/img/banner.jpg"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        alt="Estudante aprendendo com um notebook e a marca Acha Cursos"
                        className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 rounded-2xl border border-white/20 bg-white/90 px-4 py-3 shadow-xl backdrop-blur sm:bottom-7 sm:left-7">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Aprender transforma</p>
                        <p className="mt-1 text-sm font-medium text-slate-700">Escolha onde quer chegar.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
