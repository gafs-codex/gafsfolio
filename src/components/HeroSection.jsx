// import Navbar from "./Navbar";
import Hero from "./sections/Hero";
import SelectedWork from "./sections/SelectedWork";
import Capabilities from "./sections/Capabilities";
import ContactBand from "./sections/ContactBand";
// import TeamStrengths from "./sections/TeamStrengths";
import Toolbox from "./sections/Toolbox";
// import SiteFooter from "./sections/SiteFooter";

export default function Home() {
    return (

        <main id="top">
            <Hero />
            <SelectedWork />
            <Toolbox />
            <Capabilities />
            <ContactBand />
        </main>

    );
}