import banner from '../assets/banner.png'

const styles = {
    section: "w-full h-[500px] mt-20 bg-cover bg-center bg-no-repeat flex items-center",
    content: "inline-flex items-start gap-8 flex-col justify-center bg-white/15 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl p-8",
    subtitle: "text-camel text-xl uppercase tracking-widest",
    title: "text-4xl font-bold md:text-5xl",
    description: "text-xl",
    suggestion: "text-camel italic text-lg md:text-xl border-b border-dashed border-camel pb-1 cursor-default select-none",
}

export default function Banner(){
    return (
        <section className={styles.section} style={{backgroundImage: `url(${banner})`}}>

            <div className={styles.content}>

                <p className={styles.subtitle}>NEW COLLECTION</p>

                <h1 className={styles.title}>Style for Everyone,<br />Everything for You</h1>

                <p className={styles.description}>Fashion for Women & Men | Shoes | Home Essentials...</p>

                <p className={styles.suggestion}>✨ Discover something you'll love</p>

            </div>

        </section>
    )
}