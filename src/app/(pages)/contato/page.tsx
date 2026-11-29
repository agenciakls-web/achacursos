import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import FormContato from '@/app/Parts/estrutura/formContato'
import ContentLinks from '@/app/Parts/dados/contentLinks'
import BannerTitle from '@/app/Parts/estrutura/BannerTitle'

export const metadata = {
    title: 'Fale conosco',
    description: 'Entre em contato com a equipe Acha Cursos.',
}

export default function Page() {
    return (
        <div className="mx-auto max-w-6xl">
            <BannerTitle Title="Fale com a gente" Description="Conte como podemos ajudar. Nossa equipe está pronta para ouvir você." />
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
                <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="contact-form-heading">
                    <h2 id="contact-form-heading" className="text-xl font-bold text-slate-950 sm:text-2xl">Envie sua mensagem</h2>
                    <p className="mb-6 mt-2 text-sm leading-6 text-muted-foreground">Preencha o formulário e retornaremos pelo contato informado.</p>
                    <FormContato />
                </section>
                <aside className="h-fit rounded-3xl bg-slate-950 p-6 text-white sm:p-8" aria-labelledby="contact-options-heading">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">Estamos por aqui</p>
                    <h2 id="contact-options-heading" className="mt-3 text-2xl font-bold">Outras formas de contato</h2>
                    <p className="mt-3 text-sm leading-6 text-slate-300">Escolha o canal que funciona melhor para você.</p>
                    <div className="mt-6 flex flex-col gap-3">
                        <a href={ContentLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-xl text-emerald-300"><FontAwesomeIcon icon={faWhatsapp} /></span>
                            <span className="min-w-0">
                                <span className="block text-xs font-semibold uppercase tracking-wide text-slate-300">WhatsApp</span>
                                <span className="mt-1 block truncate text-sm font-semibold">{ContentLinks.phoneShow}</span>
                            </span>
                            <span aria-hidden="true" className="ml-auto transition-transform group-hover:translate-x-1">→</span>
                        </a>
                        <a href={ContentLinks.email} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-lg text-sky-300"><FontAwesomeIcon icon={faEnvelope} /></span>
                            <span className="min-w-0">
                                <span className="block text-xs font-semibold uppercase tracking-wide text-slate-300">E-mail</span>
                                <span className="mt-1 block truncate text-sm font-semibold">{ContentLinks.emailShow}</span>
                            </span>
                            <span aria-hidden="true" className="ml-auto transition-transform group-hover:translate-x-1">→</span>
                        </a>
                    </div>
                </aside>
            </div>
        </div>
    )
}
