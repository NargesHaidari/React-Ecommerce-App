import { Outlet, useLocation } from "react-router-dom"
import Navigation from "./Navigation.jsx"
import ScrollToHash from "./ScrollToHash.jsx"

export default function Layout() {
    const { pathname } = useLocation()

    return (
        <>
            <ScrollToHash />
            <Navigation />
            <main className={pathname === "/" ? "" : "pt-20"}>
                <Outlet />
            </main>
        </>
    )
}