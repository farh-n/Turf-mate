import TurfCard from "./TurfCard";
import type { Turf } from "../../types/turf";
interface TurfGridProps{
  turfs:Turf[];
}

const TurfGrid=({
  turfs
}:TurfGridProps)=>{
  return(
  <section className="px-6 py-10">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-8 ">
      {turfs.map((turf)=>(
        <TurfCard 
          key={turf.id}
          turf={turf}
        />
      ))}
      
    </div>
  </section>
  );
};

export default TurfGrid;