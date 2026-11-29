import { Suspense } from 'react'
import { LoadingRecentes } from '@/app/Parts/Utils/loading'
import { ProductRecents } from '@/app/Parts/Components/ProductRecents'

export default function ProdutosRecentes() {
    return (
        <div className="hidden md:block">
            <Suspense fallback={<LoadingRecentes />}>
                <ProductRecents />
            </Suspense>
        </div>
    )
}
