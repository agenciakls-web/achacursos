'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faCircleQuestion } from '@fortawesome/free-regular-svg-icons'
import { Menu as MenuIcon, Search, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import SearchBar from './SearchBar'
import ContentLinks from '../dados/contentLinks'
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

    const closeMenu = () => {
        setMenuOpen(false)
        setSearchOpen(false)
    }

    const renderNavigation = (mobile = false) => (
        <ul className={mobile ? 'flex flex-col gap-1 py-2' : 'flex flex-wrap items-center gap-1'}>
            {navigation.map(({ title, href }) => {
                const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
                return (
                    <li key={href}>
                        <Link
                            href={href}
                            aria-current={active ? 'page' : undefined}
                            onClick={closeMenu}
                            className={`block rounded-full px-4 py-2.5 text-sm font-semibold transition-colors md:px-2.5 md:py-2 md:text-xs lg:px-3 lg:text-sm ${active ? 'bg-secondary text-primary' : 'text-slate-600 hover:bg-slate-100 hover:text-primary'}`}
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

                    <div className="ml-auto hidden items-center gap-5 xl:flex">
                        <Link href="/duvidas" className="flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-primary">
                            <FontAwesomeIcon icon={faCircleQuestion} className="text-primary" />
                            <span>Dúvidas</span>
                        </Link>
                        <a href={ContentLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90">
                            <FontAwesomeIcon icon={faWhatsapp} />
                            <span>Fale conosco</span>
                        </a>
                    </div>

                    <div className="ml-auto flex items-center gap-2 xl:hidden">
                        <button
                            type="button"
                            aria-label={searchOpen ? 'Fechar busca' : 'Abrir busca'}
                            aria-expanded={searchOpen}
                            aria-controls="mobile-search"
                            onClick={() => {
                                setSearchOpen((open) => !open)
                                setMenuOpen(false)
                            }}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary md:hidden"
                        >
                            {searchOpen ? <X aria-hidden="true" className="h-4 w-4" /> : <Search aria-hidden="true" className="h-4 w-4" />}
                        </button>
                        <button
                            type="button"
                            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                            onClick={() => {
                                setMenuOpen((open) => !open)
                                setSearchOpen(false)
                            }}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-secondary/80 md:hidden"
                        >
                            {menuOpen ? <X aria-hidden="true" className="h-4 w-4" /> : <MenuIcon aria-hidden="true" className="h-4 w-4" />}
                        </button>
                    </div>
                </div>

                {searchOpen && (
                    <div id="mobile-search" className="border-t border-slate-100 py-4 md:hidden">
                        <SearchBar />
                    </div>
                )}
            </div>

            <nav aria-label="Navegação principal" className="border-t border-slate-100">
                <div className="mx-auto hidden max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 md:flex xl:py-0">
                    {renderNavigation()}
                    <div className="hidden shrink-0 items-center gap-4 lg:flex xl:hidden">
                        <Link href="/duvidas" className="flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-primary">
                            <FontAwesomeIcon icon={faCircleQuestion} className="text-primary" />
                            <span>Dúvidas</span>
                        </Link>
                        <a href={ContentLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90">
                            <FontAwesomeIcon icon={faWhatsapp} />
                            <span>Fale conosco</span>
                        </a>
                    </div>
                </div>
                {menuOpen && (
                    <div id="mobile-navigation" className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 md:hidden">
                        {renderNavigation(true)}
                        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                            <Link href="/duvidas" onClick={closeMenu} className="rounded-full px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-primary">Dúvidas</Link>
                            <a href={ContentLinks.whatsapp} target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90">
                                <FontAwesomeIcon icon={faWhatsapp} />
                                Fale conosco
                            </a>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    )
}
