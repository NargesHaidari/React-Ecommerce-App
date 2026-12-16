import { Link } from "react-router-dom"
import { categoriesProducts } from "../data/products.js"

const styles = {
    section: "scroll-mt-20 my-20 flex flex-col gap-6 items-center px-4",
    heading: "text-camel font-semibold text-4xl flex flex-col items-center",
    eyebrow: "text-gray-500 text-lg",
    description: "text-gray-500 text-lg text-center",
    grid: "w-full flex justify-center gap-2 flex-wrap",
    card: "flex flex-col items-center justify-end p-3 rounded-2xl min-w-64 h-[400px] bg-cover bg-no-repeat bg-center",
    content: "flex flex-col items-center bg-black/30 w-full rounded-2xl py-2",
    iconWrapper: "w-12 h-12 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/10",
    icon: "text-white text-2xl",
    categoryLink: "text-white text-2xl hover:scale-105 transition-all duration-200 active:scale-100",
    shopLink: "text-camel hover:text-white transition-all duration-200 active:scale-95",
}

export default function FeaturedProducts() {
    return (
        <div id="categories" className={styles.section}>
            <h2 className={styles.heading}>
                <div className={styles.eyebrow}>SHOP BY</div>
                Categories
            </h2>
            <p className={styles.description}>
                Browse our top categories and find your perfect style
            </p>
            <div className={styles.grid}>
                {categoriesProducts.map((item) => (
                    <div
                        key={item.category}
                        className={styles.card}
                        style={{ backgroundImage: `url(${item.image})` }}
                    >
                        <div className={styles.content}>
                            <div className={styles.iconWrapper}>
                                <i className={`fa-solid ${item.icon} ${styles.icon}`}></i>
                            </div>
                            <Link to={item.path} className={styles.categoryLink}>
                                {item.category}
                            </Link>
                            <Link to={item.path} className={styles.shopLink}>
                                Shop now <i className="fa-solid fa-arrow-right"></i>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}