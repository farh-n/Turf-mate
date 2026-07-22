import type { Turf } from "../../types/turf";

interface AboutSectionProps{
  turf:Turf;
}

const AboutSection = ({turf}:AboutSectionProps)=>{
  return(
    <section className=" max-w-2xl mb-4">
      <h2 className="text-2xl font-bold">About</h2>
      <div className="mt-4">
        {turf.description}
      </div>
      <hr className=" my-5 border border-white/5 "/>
    </section>
  )
}

export default AboutSection;