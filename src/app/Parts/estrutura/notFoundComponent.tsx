import Link from 'next/link'
import BannerTitle from './BannerTitle'

export default function NotFoundComponent() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12">
            <BannerTitle Title="Página não encontrada" Description="O endereço pode ter sido alterado ou não está disponível." />
            <section className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10 sm:py-16">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent">Erro 404</span>
                <h2 className="mt-3 text-2xl font-bold text-slate-950 sm:text-3xl">Não encontramos esta página</h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">Confira o endereço ou volte para explorar cursos e oportunidades.</p>
                <Link href="/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">
                    Voltar ao início <span aria-hidden="true">→</span>
                </Link>
            </section>
        </main>
    )
}
