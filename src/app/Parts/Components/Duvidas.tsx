'use client'

import { Accordion } from 'flowbite-react'

const ListDuvidas = [
    {
        title: 'Como faço para comprar um curso?',
        slug: 'compra',
        content: 'Você entra na página do curso e clica em comprar ou em conhecer o curso, então é redirecionado para a instituição de ensino ou página de curso para comprar o curso que deseja! A partir de então a instituição passar a ser 100% responsável pela entrega do material e conteúdo do curso.',
    },
    {
        title: 'Como são as aulas e cursos?',
        slug: 'aulas',
        content: 'As aulas dos cursos online são vídeos gravados que você pode acessar através de plataforma e ver as aulas quando quiser! Os e-books são enviados em PDF para leitura. Os cursos presenciais e faculdades precisam ser verificados a disponibilidade na sua região ou se existe EAD para o caso das faculdades.',
    },
    {
        title: 'Os cursos da plataforma são atualizados?',
        slug: 'atualizacoes',
        content: 'O curso contém todas as aulas de tecnologias mais modernas usadas no mercados e exemplos reais de uso dessas tecnologias.',
    },
    {
        title: 'E se eu tiver dúvidas e dificuldades?',
        slug: 'duvidas',
        content: 'Em cada curso normalmente tem uma área de dúvidas, comunidade e suporte. Importante conferir com os responsáveis do curso.',
    },
    {
        title: 'Como funcionam garantias?',
        slug: 'garantias',
        content: 'Cada curso tem um prazo mínimo de solicitar a garantia, a quantidade mínima é de 7 dias. Confira na página do curso escolhido a garantia.',
    },
    {
        title: 'Consigo acesso a bolsas e descontos?',
        slug: 'descontos',
        content: 'O propósito real do Acha Cursos é encontrar as melhores ofertas de cursos.',
    },
]

export default function Duvidas() {
    return (
        <Accordion collapseAll className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-3">
            {ListDuvidas.map((item) => (
                <Accordion.Panel key={item.slug}>
                    <Accordion.Title className="my-1 rounded-xl bg-white px-4 py-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:bg-secondary hover:text-primary focus:ring-2 focus:ring-primary sm:px-5 sm:text-base">
                        {item.title}
                    </Accordion.Title>
                    <Accordion.Content className="px-4 pb-5 pt-1 sm:px-5">
                        <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">{item.content}</p>
                    </Accordion.Content>
                </Accordion.Panel>
            ))}
        </Accordion>
    )
}
