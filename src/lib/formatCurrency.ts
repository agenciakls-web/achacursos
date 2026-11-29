const currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
})

export function formatCurrency(value: string | number | null | undefined) {
    const amount = Number(value)
    return Number.isFinite(amount) && amount > 0
        ? currencyFormatter.format(amount)
        : 'Preço sob consulta'
}

export function getDisplayPrice(price: string | number, priceDiscount?: string | number | null) {
    const discountedPrice = Number(priceDiscount)
    return Number.isFinite(discountedPrice) && discountedPrice > 0
        ? discountedPrice
        : Number(price)
}
