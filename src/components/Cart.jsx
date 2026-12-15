import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from './context/CartContext'

const styles = {
    page: "min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10",
    container: "max-w-6xl mx-auto",
    header: "flex items-center justify-between mb-8",
    heading: "text-2xl sm:text-3xl font-bold text-gray-800",
    backLink: "flex items-center gap-2 border border-gray-300 bg-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-100 transition",
    content: "grid grid-cols-1 lg:grid-cols-3 gap-6 items-start",
    productList: "lg:col-span-2 flex flex-col gap-4",
    card: "bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4 sm:gap-6 transition hover:shadow-md",
    imageWrapper: "w-28 h-28 sm:w-32 sm:h-32 shrink-0 bg-gray-50 rounded-xl overflow-hidden",
    image: "w-full h-full object-cover",
    info: "flex-1 w-full text-center sm:text-left",
    title: "text-base sm:text-lg font-semibold text-gray-800 mb-2",
    rating: "text-sm text-gray-500 mb-3",
    starIcon: "text-yellow-400 fa-solid fa-star ml-1",
    price: "text-lg font-bold text-blue-600",
    controlsWrapper: "flex flex-col items-center gap-3 w-full sm:w-auto",
    quantityControls: "flex items-center gap-4 bg-gray-100 rounded-full p-1",
    quantityButton: "w-8 h-8 rounded-full bg-white text-blue-600 font-bold text-lg hover:bg-blue-600 hover:text-white transition",
    quantity: "font-semibold text-gray-800 min-w-4 text-center",
    removeButton: "text-red-500 text-sm hover:text-red-700 transition flex items-center gap-2",
    summary: "bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm lg:sticky lg:top-6",
    summaryTitle: "text-xl font-bold text-gray-800 pb-4 border-b",
    summaryRow: "flex justify-between items-center py-3 text-gray-600",
    summaryValue: "font-semibold text-gray-800",
    totalRow: "flex justify-between items-center border-t pt-4 mt-2",
    totalPrice: "text-2xl font-bold text-blue-600",
    checkoutButton: "w-full bg-blue-600 text-white py-3 rounded-xl font-semibold mt-6 hover:bg-blue-700 transition active:scale-95",
    empty: "bg-white rounded-2xl p-10 text-center shadow-sm",
    emptyIcon: "fa-solid fa-cart-shopping text-5xl text-gray-300 mb-5",
    emptyText: "text-xl font-semibold text-gray-700 mb-4",
}

function handleQuantity(products, setProducts, id, change) {
    setProducts(
        products.map(product =>
            product.id === id
                ? {
                    ...product,
                    quantity: Math.max(1, (product.quantity || 1) + change)
                }
                : product
        )
    )
}

function handleRemove(products, setProducts, id) {
    setProducts(products.filter(product => product.id !== id))
}

export default function Cart() {

    const { products, setProducts } = useContext(CartContext)

    const totalItems = products.reduce(
        (sum, item) => sum + (item.quantity || 1), 0
    )

    const totalPrice = products.reduce(
        (sum, item) => sum + item.price * (item.quantity || 1), 0
    )

    return (
        <div className={styles.page}>
            <div className={styles.container}>

                {/* Header */}
                <div className={styles.header}>
                    <h2 className={styles.heading}>
                        Shopping Cart
                    </h2>

                    <Link to="/" className={styles.backLink}>
                        <i className="fa-solid fa-arrow-left"></i>
                        Back
                    </Link>
                </div>

                {products.length === 0 ? (

                    /* Empty Cart */
                    <div className={styles.empty}>
                        <i className={styles.emptyIcon}></i>

                        <p className={styles.emptyText}>
                            Your cart is empty!
                        </p>

                        <Link
                            to="/"
                            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
                        >
                            Continue Shopping
                        </Link>
                    </div>

                ) : (

                    <div className={styles.content}>

                        {/* Product List */}
                        <div className={styles.productList}>

                            {products.map(item => (

                                <div className={styles.card} key={item.id}>

                                    {/* Product Image */}
                                    <div className={styles.imageWrapper}>
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className={styles.image}
                                        />
                                    </div>

                                    {/* Product Information */}
                                    <div className={styles.info}>

                                        <h3 className={styles.title}>
                                            {item.title}
                                        </h3>

                                        <p className={styles.rating}>
                                            {item.rating}
                                            <i className={styles.starIcon}></i>
                                        </p>

                                        <p className={styles.price}>
                                            ${item.price}
                                        </p>

                                        <p className="text-sm text-gray-500 mt-2">
                                            Subtotal: $
                                            {(item.price * (item.quantity || 1)).toFixed(2)}
                                        </p>

                                    </div>

                                    {/* Quantity & Remove */}
                                    <div className={styles.controlsWrapper}>

                                        <div className={styles.quantityControls}>

                                            <button
                                                onClick={() =>
                                                    handleQuantity(
                                                        products,
                                                        setProducts,
                                                        item.id,
                                                        -1
                                                    )
                                                }
                                                className={styles.quantityButton}
                                            >
                                                -
                                            </button>

                                            <span className={styles.quantity}>
                                                {item.quantity || 1}
                                            </span>

                                            <button
                                                onClick={() =>
                                                    handleQuantity(
                                                        products,
                                                        setProducts,
                                                        item.id,
                                                        1
                                                    )
                                                }
                                                className={styles.quantityButton}
                                            >
                                                +
                                            </button>

                                        </div>

                                        <button
                                            onClick={() =>
                                                handleRemove(
                                                    products,
                                                    setProducts,
                                                    item.id
                                                )
                                            }
                                            className={styles.removeButton}
                                        >
                                            <i className="fa-solid fa-trash"></i>
                                            Remove
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                        {/* Order Summary */}
                        <div className={styles.summary}>

                            <h3 className={styles.summaryTitle}>
                                Order Summary
                            </h3>

                            <div className={styles.summaryRow}>
                                <span>Products</span>
                                <span className={styles.summaryValue}>
                                    {products.length}
                                </span>
                            </div>

                            <div className={styles.summaryRow}>
                                <span>Total Items</span>
                                <span className={styles.summaryValue}>
                                    {totalItems}
                                </span>
                            </div>

                            <div className={styles.summaryRow}>
                                <span>Shipping</span>
                                <span className="text-green-600 font-semibold">
                                    Free
                                </span>
                            </div>

                            <div className={styles.totalRow}>
                                <span className="font-bold text-gray-800">
                                    Total
                                </span>

                                <span className={styles.totalPrice}>
                                    ${totalPrice.toFixed(2)}
                                </span>
                            </div>

                            <button className={styles.checkoutButton}>
                                Proceed to Checkout
                                <i className="fa-solid fa-arrow-right ml-2"></i>
                            </button>

                            <Link
                                to="/"
                                className="block text-center text-sm text-gray-500 mt-4 hover:text-blue-600 transition"
                            >
                                Continue Shopping
                            </Link>

                        </div>

                    </div>
                )}

            </div>
        </div>
    )
}
