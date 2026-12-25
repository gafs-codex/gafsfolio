import Hero from "@/src/components/sections/Hero"
import SelectedWork from "@/src/components/sections/SelectedWork"
import Toolbox from "@/src/components/sections/Toolbox"
import Capabilities from "@/src/components/sections/Capabilities"
import ContactBand from "@/src/components/sections/ContactBand"

export default function HomePage() {
    return (
        <main id="top">
            <Hero />
            <SelectedWork />
            <Toolbox />
            <Capabilities />
            <ContactBand />
        </main>
    )
}