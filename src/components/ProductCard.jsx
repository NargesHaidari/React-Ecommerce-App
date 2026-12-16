import { useContext } from "react"
import { CartContext } from "./context/CartContext.jsx"

const styles = {
    card: "bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 text-center transition hover:shadow-md",
    imageWrapper: "w-full aspect-[4/5] bg-gray-50 rounded-xl overflow-hidden",
    image: "w-full h-full object-cover object-center transition duration-300 hover:scale-105",
    title: "text-base sm:text-lg font-semibold text-gray-800",
    rating: "text-sm text-gray-500",
    starIcon: "text-yellow-400 fa-solid fa-star mr-1",
    price: "text-lg font-bold text-blue-600",
    addButton: "w-full bg-blue-600 text-white py-2 rounded-xl font-semibold mt-auto hover:bg-blue-700 transition active:scale-95",
}

export default function ProductCard({ item }) {
    const { addToCart } = useContext(CartContext)

    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <img className={styles.image} src={item.image} alt={item.title} />
            </div>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.rating}>
                <i className={styles.starIcon}></i>
                {item.rating}
            </p>
            <p className={styles.price}>{item.price}$</p>
            <button type="button" onClick={() => addToCart(item)} className={styles.addButton}>
                Add to cart
            </button>
        </div>
    )
}