import Product from "@/models/Product.model";

export type TProduct = {
    _id: string
    name: string
    slug: string
    description: string
    price: number
    comparePrice: number
    images: string[]
    category: string
    brand: string
    stock: number
    ratings: {
        average: number
        count: number
    }
    isActive: boolean
    isFeatured: boolean
    tags: string[]
    specifications: Record<string, string>
    discountPercentage: number
    createdAt: string
    updatedAt: string
}

