import Reveal from "@/src/components/ui/Reveal"
import ContactBand from "@/src/components/sections/ContactBand"
import { work } from "@/src/data/work"

export default function WorkPage() {
    return (
        <main className="main-content">
            <section className="page-intro container-wide">
                <Reveal>
                    <span className="section-kicker">{work.kicker}</span>
                    <h1 className="page-title">{work.title}</h1>
                    <p className="page-lede">{work.lede}</p>
                </Reveal>
            </section>

            <ContactBand />
        </main>
    )
}