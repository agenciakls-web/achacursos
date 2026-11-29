
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faYoutube, faFacebookSquare } from '@fortawesome/free-brands-svg-icons'
import ImgLogo from '../../../../public/img/logo.png'
import Image from 'next/image'
import Link from 'next/link'
import ContentLinks from '../dados/contentLinks'

const Footer = () => (
    <footer className="border-t border-slate-200 bg-white py-12 md:py-16" id="rodape">
        <div className="container mx-auto px-4">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
                <div>
                    <Image src={ImgLogo} width={176} height={64} className="mb-5 h-12 w-auto" alt="Acha Cursos" />
                    <h2 className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-primary">Aprender abre caminhos</h2>
                    <p className="max-w-sm text-sm leading-7 text-muted-foreground">
                        Encontre oportunidades de aprendizado para desenvolver novas habilidades e seguir em frente na sua carreira.
                    </p>
                </div>
                <div>
                    <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-slate-900">Explore</h2>
                    <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                        <li><Link href="/cursos" className="transition-colors hover:text-primary">Cursos online</Link></li>
                        <li><Link href="/ebooks" className="transition-colors hover:text-primary">E-books</Link></li>
                        <li><Link href="/presenciais" className="transition-colors hover:text-primary">Cursos presenciais</Link></li>
                        <li><Link href="/faculdade" className="transition-colors hover:text-primary">Faculdade</Link></li>
                        <li><Link href="/profissao" className="transition-colors hover:text-primary">Por profissão</Link></li>
                    </ul>
                </div>
                <div>
                    <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-slate-900">Acompanhe</h2>
                    <p className="mb-4 text-sm leading-6 text-muted-foreground">Novidades, dicas e oportunidades para continuar aprendendo.</p>
                    <div className="flex gap-3">
                        <Link href={ContentLinks.facebook} aria-label="Facebook do Acha Cursos" className="inline-flex size-10 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-primary hover:text-white">
                            <FontAwesomeIcon icon={faFacebookSquare} />
                        </Link>
                        <Link href={ContentLinks.instagram} aria-label="Instagram do Acha Cursos" className="inline-flex size-10 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-primary hover:text-white">
                            <FontAwesomeIcon icon={faInstagram} />
                        </Link>
                        <Link href={ContentLinks.youtube} aria-label="YouTube do Acha Cursos" className="inline-flex size-10 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-primary hover:text-white">
                            <FontAwesomeIcon icon={faYoutube} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </footer>
)

export default Footer
