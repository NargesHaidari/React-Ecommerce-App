import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export default function ScrollToHash() {
    const { hash, key } = useLocation()

    useEffect(() => {
        if (!hash) {
            window.scrollTo(0, 0)
            return
        }

        const frame = requestAnimationFrame(() => {
            document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" })
        })

        return () => cancelAnimationFrame(frame)
    }, [hash, key])

    return null
}