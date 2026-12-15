import { useState } from 'react'
import logo from '../assets/logo.png'
import MenuIcon from './MenuIcon'
import SearchIcon from './SearchIcon'
import { Link } from 'react-router-dom'

const styles = {
    nav: "bg-white z-50 h-20 shadow-md flex justify-around fixed left-0 right-0 top-0",
    logoWrapper: "h-full inline-flex items-center",
    logo: "h-3/4",
    menu: "hidden lg:flex gap-6 items-center text-2xl text-camel font-semibold",
    navLink: "relative after:content-[''] after:absolute after:-bottom-1 after:w-0 hover:after:w-full hover:cursor-pointer after:h-0.5 after:left-0 after:right-0 after:bg-camel after:transition-all after:duration-300 after:ease-in-out",
    actions: "inline-flex gap-2 flex-wrap items-center md:gap-4",
    cartIcon: "fa-sharp fa-solid fa-cart-shopping hover:text-camel cursor-pointer transition-all duration-200",
    hideOnSearch: "max-[550px]:!hidden",
}

export default function Navigation(){
    const [open, setOpen] = useState(false)

    function handleSearchInput(){
        setOpen(!open)
    }

    return(
        <nav className={styles.nav}>
            <div className={`${styles.logoWrapper} ${open ? styles.hideOnSearch : ''}`}>
                <img src={logo} alt="Logo" className={styles.logo} />
            </div>
            <ul className={styles.menu}>
                <li><a href="#header" className={styles.navLink}>Home</a></li>
                <li><a href="#categories" className={styles.navLink}>Categories</a></li>
                <li><a href="#deals" className={styles.navLink}>Deals</a></li>
                <li><Link to="/cart" className={styles.navLink}>Cart</Link></li>
                <li><a href="#footer" className={styles.navLink}>Footer</a></li>
            </ul>
            <div className={styles.actions}>
                <SearchIcon onClick={handleSearchInput} open={open} />
                <Link to="/cart"><i className={`${styles.cartIcon} ${open ? styles.hideOnSearch : ''}`}></i></Link>
                <MenuIcon searchOpen={open} />
            </div>
        </nav>
    )
}