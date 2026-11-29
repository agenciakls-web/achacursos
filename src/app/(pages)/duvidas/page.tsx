import Duvidas from '@/app/Parts/Components/Duvidas'
import BannerTitle from '@/app/Parts/estrutura/BannerTitle'

export const metadata = {
    title: 'Dúvidas frequentes',
    description: 'Encontre respostas sobre cursos, compras, acesso e suporte no Acha Cursos.',
}

export default function Page() {
    return (
        <div className="mx-auto max-w-4xl">
            <BannerTitle Title="Dúvidas frequentes" Description="Respostas rápidas para ajudar você a encontrar e escolher seu próximo curso." />
            <Duvidas />
        </div>
    )
}
