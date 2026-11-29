import axios from 'axios';
import { Params } from '../Types/searchParams';
import NotFoundComponent from '../estrutura/notFoundComponent';
import ProductSingleContent from './ProductSingleContent';

export default async function ProductSingle({ params }: { params: Promise<Params> }) {
    const { slug } = await params;
    try {
        const response = await axios.get(`${process.env.local_api}cursos/single`, {
            params: { slug: slug || "" },
        })

        if (!response.data) return <NotFoundComponent />

        return (
            <div className="container mx-auto px-4">
                <ProductSingleContent data={response.data} />
            </div>
        )
    } catch {
        return <NotFoundComponent />
    }
}
