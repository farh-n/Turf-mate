import type { Turf } from "../../types/turf";

interface AmenetiesSectionProps{
  turf:Turf;
}

const AmenetiesSection=({turf}:AmenetiesSectionProps)=>{
  return(
    <section>
      <h2 className="text-2xl font-bold">Ameneties</h2>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 py-4 gap-2 ">
        {turf.amenities.map((amenity)=>(
          <div key={amenity} className="p-2 rounded-xl bg-white/5 border border-white/10">
            {amenity}
          </div>
        ))}
      </div>
      <hr className=" my-5 border border-white/5 "/>
    </section>
  );
};
export default AmenetiesSection;