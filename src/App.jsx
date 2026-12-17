import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Layout from "./components/Layout.jsx"
import LandingPage from "./components/LandingPage.jsx"
import FeaturedProducts2 from "./components/FeaturedProducts2.jsx"
import Clothing from "./components/Clothing"
import Shoes from "./components/Shoes"
import Electronic from "./components/Electronic"
import HomeLiving from "./components/HomeLiving.jsx"
import TopSellers2 from "./components/TopSellers2.jsx"
import Cart from "./components/Cart.jsx"
import Deals from "./components/Deals.jsx"

export default function App() {
    return (
        <Router basename="/React-Ecommerce-App">
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/featuredProducts2" element={<FeaturedProducts2 />} />
                    <Route path="/clothing" element={<Clothing />} />
                    <Route path="/shoes" element={<Shoes />} />
                    <Route path="/electronics" element={<Electronic />} />
                    <Route path="/home&living" element={<HomeLiving />} />
                    <Route path="/topSellers2" element={<TopSellers2 />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/deals" element={<Deals />} />
                    <Route path="/login" element={<div className="p-10">Login page</div>} />
                    <Route path="/signup" element={<div className="p-10">Sign up page</div>} />         
                </Route>
            </Routes>
        </Router>
    )
}