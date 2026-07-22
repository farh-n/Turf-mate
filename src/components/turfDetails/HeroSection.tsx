import type { Turf } from "../../types/turf";
import {MapPin, Star} from "lucide-react"

interface HeroSectioProps{
  turf:Turf;
}

const HeroSection=({turf}:HeroSectioProps)=>{
  return(
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="overflow-hidden rounded-3xl">
        <img
          src={turf.images[0]}
          alt={turf.name}
          className="w-full h-[420px] object-cover"
        />
      </div>
      <div className="mt-10  flex flex-col gap-1">
        <div className="mt-8  flex items-start justify-start gap-10 ">
          <h1 className="text-4xl font-bold">{turf.name}</h1>
          <div className="flex items-center gap-2 ">
            <Star size={20} className="fill-yellow-400 text-yellow-400"/>
            <span className="text-lg font-semibold">{turf.rating}</span>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-gray-400">
          <MapPin size={18} className="fill-liime-400 text-lime-400"/>
          <span>{turf.location}</span>
        </div>
        <div className="flex flex-wrap mt-6 gap-3">
          {turf.offerings.map((offering)=>(
            <span
              key={offering.sport}
              className="rounded-full bg-lime-500/10 px-4 py-2 text-sm font-medium text-lime-400 "
            >
              {offering.sport}
            </span>
          ))}
        </div>
      </div>
      <hr className="my-10 border-white/5"/>
      
    </section>
  )
}

export default HeroSection;