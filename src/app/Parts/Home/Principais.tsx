import ProductHighlight from '@/app/Parts/Components/ProductHighlight'
import axios from 'axios'
import { Suspense } from 'react'
import { LoadingCursos } from '@/app/Parts/Utils/loading'
import Link from 'next/link'

async function GetData() {
    let courses: any[] = []
    let hasError = false

    try {
        const response = await axios.get(process.env.local_api + 'cursos/recentes')
        courses = Array.isArray(response.data) ? response.data : []
    } catch {
        hasError = true
    }

    if (courses.length === 0) {
        return (
            <div role="status" className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-8 text-center">
                <p className="font-semibold text-slate-800">{hasError ? 'Não foi possível carregar os cursos agora.' : 'Nenhum curso disponível no momento.'}</p>
                {hasError && <p className="mt-1 text-sm text-muted-foreground">Tente novamente em instantes.</p>}
            </div>
        )
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((curso: any) => <ProductHighlight key={curso.id} content={curso} />)}
        </div>
    )
}

export default function Principais() {
    return (
        <section className="bg-white py-10 md:py-16" id="destaque-principais" aria-labelledby="popular-heading">
            <div className="container mx-auto px-4">
                <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Inspire-se</p>
                        <h2 id="popular-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Destaques da semana</h2>
                    </div>
                    <nav aria-label="Categorias de cursos" className="flex flex-wrap gap-2">
                        <Link href="/cursos" className="rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white sm:text-sm">Cursos online</Link>
                        <Link href="/presenciais" className="rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white sm:text-sm">Presenciais</Link>
                        <Link href="/ebooks" className="rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white sm:text-sm">E-books</Link>
                    </nav>
                </div>
                <Suspense fallback={<LoadingCursos />}>
                    <GetData />
                </Suspense>
                <div className="mt-8 text-center">
                    <Link href="/cursos" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90">
                        Explorar catálogo <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>
        </section>
    )
}
