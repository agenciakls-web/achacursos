import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
    title: {
        default: 'Acha Cursos | Encontre seu próximo curso',
        template: '%s | Acha Cursos',
    },
    description: 'Encontre cursos online, e-books, formações presenciais e oportunidades para dar o próximo passo na sua carreira.',
    applicationName: 'Acha Cursos',
    openGraph: {
        siteName: 'Acha Cursos',
        locale: 'pt_BR',
        type: 'website',
    },
}

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#08618d',
}

export default function RootLayout({ children, }: { children: React.ReactNode }) {
    return (
        <html lang="pt-BR">
            <body className={inter.className}>
                <Script id="google-analytics">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'G-M07DWZJBEH');
                `}
                </Script>
                <Script async src="https://www.googletagmanager.com/gtag/js?id=G-M07DWZJBEH" />
                {children}
            </body>
        </html>
    )
}
