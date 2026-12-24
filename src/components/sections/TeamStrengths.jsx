// import Reveal from "../ui/Reveal";
// import SectionHeading from "../ui/SectionHeading";
// import { strengths } from "@/src/data/home";

// export default function TeamStrengths() {
//     return (
//         <section className="section-band section-band--line">
//             <div className="container-wide">
//                 <Reveal>
//                     <SectionHeading
//                         kicker="On a team"
//                         title="What I bring."
//                         description="Where I add the most value when I join a product team."
//                     />
//                 </Reveal>

//                 <div className="team-grid">
//                     {strengths.map(({ title, text, points }) => (
//                         <Reveal as="article" key={title} className="team-card">
//                             <h3>{title}</h3>
//                             <p>{text}</p>
//                             {/* <ul>
//                                 {points.map((point) => (
//                                     <li key={point}>{point}</li>
//                                 ))}
//                             </ul> */}
//                         </Reveal>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }