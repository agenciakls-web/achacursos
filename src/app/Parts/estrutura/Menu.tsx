'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faCircleQuestion } from '@fortawesome/free-regular-svg-icons'
import { faBars, faMagnifyingGlass, faXmark } from '@fortawesome/free-solid-svg-icons'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import SearchBar from './SearchBar'
import ImgLogo from '../../../../public/img/logo.png'

const navigation = [
    { title: 'Início', href: '/' },
    { title: 'Cursos online', href: '/cursos' },
    { title: 'E-books', href: '/ebooks' },
    { title: 'Presenciais', href: '/presenciais' },
    { title: 'Faculdade', href: '/faculdade' },
    { title: 'Por profissão', href: '/profissao' },
]

export default function Menu() {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)

    const renderNavigation = (mobile = false) => (
        <ul className={mobile ? 'flex flex-col gap-1 py-2' : 'flex items-center gap-1'}>
            {navigation.map(({ title, href }) => {
                const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
                return (
                    <li key={href}>
                        <Link
                            href={href}
                            aria-current={active ? 'page' : undefined}
                            onClick={() => setMenuOpen(false)}
                            className={`block rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${active ? 'bg-secondary text-primary' : 'text-slate-600 hover:bg-slate-100 hover:text-primary'}`}
                        >
                            {title}
                        </Link>
                    </li>
                )
            })}
        </ul>
    )

    return (
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex min-h-[76px] items-center gap-4 lg:gap-8">
                    <Link href="/" aria-label="Acha Cursos — página inicial" className="shrink-0">
                        <Image src={ImgLogo} width={176} height={64} className="h-12 w-auto" alt="Acha Cursos" priority />
                    </Link>

                    <div className="hidden min-w-0 flex-1 md:block">
                        <SearchBar />
                    </div>

                    <div className="ml-auto hidden items-center gap-5 md:flex">
                        <Link href="/duvidas" className="flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-primary">
                            <FontAwesomeIcon icon={faCircleQuestion} className="text-primary" />
                            <span>Dúvidas</span>
                        </Link>
                        <Link href="/contato" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90">
                            <FontAwesomeIcon icon={faWhatsapp} />
                            <span>Fale conosco</span>
                        </Link>
                    </div>

                    <div className="ml-auto flex items-center gap-2 md:hidden">
                        <button
                            type="button"
                            aria-label={searchOpen ? 'Fechar busca' : 'Abrir busca'}
                            aria-expanded={searchOpen}
                            onClick={() => {
                                setSearchOpen((open) => !open)
                                setMenuOpen(false)
                            }}
                            className="inline-flex size-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary"
                        >
                            <FontAwesomeIcon icon={searchOpen ? faXmark : faMagnifyingGlass} />
                        </button>
                        <button
                            type="button"
                            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen((open) => !open)}
                            className="inline-flex size-10 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-secondary/80"
                        >
                            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
                        </button>
                    </div>
                </div>

                {searchOpen && (
                    <div className="border-t border-slate-100 py-4 md:hidden">
                        <SearchBar />
                    </div>
                )}
            </div>

            <nav aria-label="Navegação principal" className="border-t border-slate-100">
                <div className="mx-auto hidden max-w-7xl px-4 sm:px-6 lg:block">
                    {renderNavigation()}
                </div>
                {menuOpen && <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:hidden">{renderNavigation(true)}</div>}
            </nav>
        </header>
    )
}
