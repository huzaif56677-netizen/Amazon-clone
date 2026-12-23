export interface product {
    id: string,
    image: string,
    name: string,
    rating: {
        stars: number,
        count: number
    },
    type?: string,
    sizeChartLink?: string,
    priceCents: number,
    keywords: string[]
}

export interface currProduct {
    id: string,
    quantity: number,
    deliveryoption: number
} 
