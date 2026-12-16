import { Link } from 'react-router-dom'
import { featuredProducts1 } from '../data/products.js'
import ProductCard from './ProductCard.jsx'

const styles = {
    section: "px-4 sm:px-6 lg:px-10 py-10 sm:py-14",
    container: "max-w-6xl mx-auto",
    header: "flex flex-wrap items-end justify-between gap-4 mb-8 sm:mb-10",
    badge: "inline-block text-xs font-semibold uppercase tracking-widest text-camel border border-camel px-3 py-1 rounded-full mb-3",
    heading: "text-3xl sm:text-4xl font-extrabold tracking-tight text-black",
    highlight: "text-camel",
    underline: "w-16 h-1 mt-3 rounded-full bg-camel",
    viewAll: "ml-auto flex items-center gap-2 border border-gray-300 bg-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-100 transition",
    arrow: "fa-solid fa-arrow-right",
    productGrid: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-4 sm:gap-6",
}

export default function FeaturedProducts1(){
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <span className={styles.badge}>Top Picks</span>
                        <h2 className={styles.heading}>Featured <span className={styles.highlight}>Products</span></h2>
                        <div className={styles.underline}></div>
                    </div>
                    <Link to="/featuredProducts2" className={styles.viewAll}>View All <i className={styles.arrow}></i></Link>
                </div>
                <div className={styles.productGrid}>
                    {featuredProducts1.map((item, index)=>(
                        <ProductCard key={index} item={item}/>
                    ))}
                </div>
            </div>
        </section>
    )
}