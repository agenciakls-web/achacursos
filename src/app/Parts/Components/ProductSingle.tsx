import { Params } from '../Types/searchParams'
import NotFoundComponent from '../estrutura/notFoundComponent'
import ProductSingleContent from './ProductSingleContent'
import { getProductBySlug } from '@/lib/catalog'

export default async function ProductSingle({ params }: { params: Promise<Params> }) {
    const { slug } = await params

    try {
        const product = await getProductBySlug(slug || '')
        if (!product) return <NotFoundComponent />

        return (
            <div className="container mx-auto px-4">
                <ProductSingleContent data={product} />
            </div>
        )
    } catch {
        return <NotFoundComponent />
    }
}
