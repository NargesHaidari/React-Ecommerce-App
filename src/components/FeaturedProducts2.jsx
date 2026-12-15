import { Link } from 'react-router-dom'
import { featuredProducts2 } from '../data/products.js'
import { useContext } from 'react'
import { CartContext } from './context/CartContext.jsx'

const styles = {
    page: "min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10",
    container: "max-w-6xl mx-auto",
    header: "flex items-center justify-between mb-8",
    heading: "text-2xl sm:text-3xl font-bold text-gray-800",
    backLink: "flex items-center gap-2 border border-gray-300 bg-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-100 transition",
    productGrid: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-4 sm:gap-6",
    card: "bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 text-center transition hover:shadow-md",
    imageWrapper: "w-full aspect-[4/5] bg-gray-50 rounded-xl overflow-hidden",
    image: "w-full h-full object-cover object-center transition duration-300 hover:scale-105",
    title: "text-base sm:text-lg font-semibold text-gray-800",
    rating: "text-sm text-gray-500",
    starIcon: "text-yellow-400 fa-solid fa-star mr-1",
    price: "text-lg font-bold text-blue-600",
    addButton: "w-full bg-blue-600 text-white py-2 rounded-xl font-semibold mt-auto hover:bg-blue-700 transition active:scale-95",
}

export default function FeaturedProducts2(){
    const { addToCart } = useContext(CartContext)

    return(
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.heading}>Featured Products</h2>
                    <Link to="/" className={styles.backLink}>Back <i className="fa-solid fa-arrow-right"></i></Link>
                </div>
                <div className={styles.productGrid}>
                    {featuredProducts2.map((item)=>(
                        <div key={item.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img className={styles.image} src={item.image} alt={item.title} />
                            </div>
                            <h3 className={styles.title}>{item.title}</h3>
                            <p className={styles.rating}><i className={styles.starIcon}></i>{item.rating}</p>
                            <p className={styles.price}>{item.price}$</p>
                            <button onClick={()=>{addToCart(item)}} className={styles.addButton}>Add to cart</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}