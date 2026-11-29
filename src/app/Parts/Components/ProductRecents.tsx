import axios from 'axios'
import Image from 'next/image'
import Link from 'next/link'

export async function ProductRecents() {
    let data: any[] = []

    try {
        const response = await axios.get(process.env.local_api + 'cursos/recentes')
        data = Array.isArray(response.data) ? response.data : []
    } catch {
        return null
    }

    if (data.length === 0) return null

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-labelledby="recent-courses-heading">
            <h2 id="recent-courses-heading" className="mb-3 text-sm font-bold text-slate-900">Cursos recentes</h2>
            <div className="flex flex-col gap-3">
                {data.map((course: any) => (
                    <Link key={course.slug} href={`/curso/${course.slug}`} className="group flex overflow-hidden rounded-xl border border-slate-100 bg-white transition-colors hover:border-primary/20 hover:bg-slate-50">
                        <Image className="h-24 w-24 shrink-0 object-cover" alt={course.title || 'Imagem do curso'} width={160} height={160} src={`/img/${course.image}`} />
                        <span className="flex min-w-0 flex-1 flex-col justify-center p-3">
                            <span className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800 transition-colors group-hover:text-primary">{course.title}</span>
                            <span className="mt-2 text-xs font-medium text-accent">Ver curso <span aria-hidden="true">→</span></span>
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    )
}
