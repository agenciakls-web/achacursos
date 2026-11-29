import axios from 'axios'
import Link, { type LinkProps } from 'next/link'
import type { ReactNode } from 'react'

interface TagSingleProps extends LinkProps {
    children: ReactNode
}

interface TagInfo {
    id: string
    title: string
    slug: string
}

function TagSingle({ children, href }: TagSingleProps) {
    return (
        <Link href={href} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-primary hover:bg-secondary hover:text-primary sm:text-sm">
            {children}
        </Link>
    )
}

export default async function BlogTags() {
    let tags: TagInfo[] = []

    try {
        const response = await axios.get(process.env.local_api + 'tags/find')
        tags = Array.isArray(response.data) ? response.data : []
    } catch {
        return null
    }

    if (tags.length === 0) return null

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-labelledby="course-tags-heading">
            <h2 id="course-tags-heading" className="mb-3 text-sm font-bold text-slate-900">Temas populares</h2>
            <div className="flex flex-wrap gap-2">
                {tags.map((tag) => <TagSingle key={tag.id} href={`/tag/${tag.slug}`}>{tag.title}</TagSingle>)}
            </div>
        </section>
    )
}
