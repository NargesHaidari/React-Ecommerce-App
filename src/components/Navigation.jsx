import { useState } from "react"
import { Link } from "react-router-dom"
import logo from "../assets/logo.png"
import MenuIcon from "./MenuIcon"
import SearchIcon from "./SearchIcon"

const styles = {
    nav: "bg-white z-50 h-20 shadow-md flex items-center justify-between px-3 sm:px-6 xl:px-10 fixed left-0 right-0 top-0",
    logoWrapper: "h-full inline-flex items-center shrink-0",
    logo: "h-3/4",
    menu: "hidden lg:flex gap-4 xl:gap-6 items-center text-lg xl:text-xl text-camel font-semibold",
    navLink: "relative after:content-[''] after:absolute after:-bottom-1 after:w-0 hover:after:w-full hover:cursor-pointer after:h-0.5 after:left-0 after:right-0 after:bg-camel after:transition-all after:duration-300 after:ease-in-out",
    actions: "inline-flex gap-2 items-center md:gap-3",
    cartIcon: "fa-sharp fa-solid fa-cart-shopping hover:text-camel cursor-pointer transition-all duration-200",
    hideOnSearch: "max-[550px]:!hidden",
    authButtons: "hidden md:flex lg:hidden xl:flex items-center gap-2",
    authIcon: "flex md:hidden lg:flex xl:hidden items-center justify-center w-9 h-9 rounded-full text-camel border border-camel hover:bg-camel hover:text-white transition-all duration-200 cursor-pointer",
    loginButton: "px-4 py-2 rounded-xl border border-camel text-camel text-sm font-semibold whitespace-nowrap hover:bg-camel hover:text-white transition-all duration-200 active:scale-95 cursor-pointer",
    signupButton: "px-4 py-2 rounded-xl border border-camel bg-camel text-white text-sm font-semibold whitespace-nowrap hover:opacity-85 transition-all duration-200 active:scale-95",
}

export default function Navigation() {
    const [open, setOpen] = useState(false)

    // موقتی: بعداً از AuthContext می‌آید
    const user = null
    const logout = () => {}

    const hide = open ? styles.hideOnSearch : ""

    return (
        <nav className={styles.nav}>
            <Link to="/#header" className={`${styles.logoWrapper} ${hide}`}>
                <img src={logo} alt="Logo" className={styles.logo} />
            </Link>

            <ul className={styles.menu}>
                <li><Link to="/#header" className={styles.navLink}>Home</Link></li>
                <li><Link to="/#categories" className={styles.navLink}>Categories</Link></li>
                <li><Link to="/deals" className={styles.navLink}>Deals</Link></li>
                <li><Link to="/cart" className={styles.navLink}>Cart</Link></li>
                <li><Link to="/#footer" className={styles.navLink}>Footer</Link></li>
            </ul>

            <div className={styles.actions}>
                <SearchIcon onClick={() => setOpen(!open)} open={open} />

                <Link to="/cart" aria-label="Cart" className={hide}>
                    <i className={styles.cartIcon}></i>
                </Link>

                {user ? (
                    <>
                        <div className={`${styles.authButtons} ${hide}`}>
                            <button type="button" onClick={logout} className={styles.loginButton}>Logout</button>
                        </div>
                        <button type="button" onClick={logout} aria-label="Logout" className={`${styles.authIcon} ${hide}`}>
                            <i className="fa-solid fa-right-from-bracket"></i>
                        </button>
                    </>
                ) : (
                    <>
                        <div className={`${styles.authButtons} ${hide}`}>
                            <Link to="/login" className={styles.loginButton}>Login</Link>
                            <Link to="/signup" className={styles.signupButton}>Sign up</Link>
                        </div>
                        <Link to="/login" aria-label="Login" className={`${styles.authIcon} ${hide}`}>
                            <i className="fa-regular fa-user"></i>
                        </Link>
                    </>
                )}

                <MenuIcon searchOpen={open} />
            </div>
        </nav>
    )
}