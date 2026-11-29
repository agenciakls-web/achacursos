import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { SearchParams } from '../Types/searchParams'

export default async function PaginationElement({ basePath, countTotal, pageCurrent, quantityPerPage, searchParams }: {
    basePath: string
    countTotal: number
    pageCurrent: number
    quantityPerPage: number
    searchParams: Promise<SearchParams>
}) {
    const resolvedSearchParams = await searchParams
    const pageCount = Math.max(1, Math.ceil(countTotal / quantityPerPage))
    const firstPage = Math.max(1, pageCurrent - 2)
    const pages = Array.from({ length: Math.max(0, Math.min(pageCount, pageCurrent + 2) - firstPage + 1) }, (_, index) => firstPage + index)

    const hrefForPage = (page: number) => {
        const query = new URLSearchParams()
        if (resolvedSearchParams.s) query.set('s', resolvedSearchParams.s)
        if (page > 1) query.set('page', String(page))
        const queryString = query.toString()
        return queryString ? `${basePath}?${queryString}` : basePath
    }

    if (pageCount <= 1) return null

    return (
        <Pagination className="my-8 text-primary">
            <PaginationContent>
                {pageCurrent > 1 && (
                    <PaginationItem>
                        <PaginationPrevious href={hrefForPage(pageCurrent - 1)} aria-label="Página anterior" />
                    </PaginationItem>
                )}
                {pages.map((page) => (
                    <PaginationItem key={page}>
                        <PaginationLink href={hrefForPage(page)} isActive={page === pageCurrent} aria-label={`Página ${page}`}>
                            {page}
                        </PaginationLink>
                    </PaginationItem>
                ))}
                {pageCurrent < pageCount && (
                    <PaginationItem>
                        <PaginationNext href={hrefForPage(pageCurrent + 1)} aria-label="Próxima página" />
                    </PaginationItem>
                )}
            </PaginationContent>
        </Pagination>
    )
}
