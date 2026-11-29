import Footer from '@/app/Parts/estrutura/Footer'
import FooterCopyright from '@/app/Parts/estrutura/FooterCopyright'
import Menu from '@/app/Parts/estrutura/Menu'
import NotFoundComponent from './Parts/estrutura/notFoundComponent'

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Menu />
            <NotFoundComponent />
            <div className="mt-auto"><Footer /></div>
            <FooterCopyright />
        </div>
    )
}
