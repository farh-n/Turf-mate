import type { Turf } from "../../types/turf";

interface AboutSectionProps{
  turf:Turf;
}

const AboutSection = ({turf}:AboutSectionProps)=>{
  return(
    <section>
      About
      <div>
        {turf.description}
      </div>
    </section>
  )
}

export default AboutSection;