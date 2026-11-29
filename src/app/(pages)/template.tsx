
import Footer from '@/app/Parts/estrutura/Footer'
import FooterCopyright from '@/app/Parts/estrutura/FooterCopyright'
import Menu from '@/app/Parts/estrutura/Menu'

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Menu />
            <main className="flex-1">
                <section className="py-6 md:py-10">
                    <div className="container mx-auto px-4">
                        {children}
                    </div>
                </section>
            </main>
            <Footer />
            <FooterCopyright />
        </div>
    )
}
