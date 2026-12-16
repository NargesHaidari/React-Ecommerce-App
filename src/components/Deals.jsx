import { Link } from "react-router-dom"
import ProductCard from "../components/ProductCard.jsx"
import {
    electronic,
    clothing,
    shoes,
    homeLiving,
    featuredProducts2,
    topSellers2,
} from "../data/products.js"

const allProducts = [
    ...electronic,
    ...clothing,
    ...shoes,
    ...homeLiving,
    ...featuredProducts2,
    ...topSellers2,
]

const styles = {
    page: "min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10",
    container: "max-w-6xl mx-auto",
    header: "flex items-center justify-between mb-8",
    heading: "text-2xl sm:text-3xl font-bold text-gray-800",
    productGrid: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-4 sm:gap-6",
}

export default function Deals() {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.heading}>Deals</h3>
                </div>

                <div className={styles.productGrid}>
                    {allProducts.map((item) => (
                        <ProductCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </div>
    )
}