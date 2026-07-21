import {MapPin,Clock,Star,ArrowRight} from "lucide-react";

import { useNavigate } from "react-router-dom";
import type { Turf } from "../../types/turf";

interface TurfCardProps{
  turf:Turf;
}

const TurfCard=({turf}:TurfCardProps)=>{
  const navigate=useNavigate();
  const startingPrice=Math.min(
    ...turf.offerings.map((offering)=>offering.pricePerHour)
  );

  const sports=turf.offerings.map((offering)=>offering.sport).join(' • ');

  return(
    <div 
      onClick={()=>navigate(`/turfs/${turf.id}`)}
      className="group cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/5 hover:border-lime-400 transition-all duration-300 "
    >
      <div className="h-48 overflow-hidden">
        <img 
          src={turf.images[0]}
          alt={turf.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="mt-2 text-2xl font-bold">
              {turf.name}
          </h2>

          <div className="flex items-end gap-1 text-yellow-400 shrink-0"> 
            <Star size={18} fill="currentColor"/>
            <span className="font-medium">{turf.rating}</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-zinc-400">
          <MapPin size={18} />
          <span>{turf.location}</span>
        </div>
        <p className="mt-2 text-lime-400 font-medium">{sports}</p>
        <p className="mt-3 text-xl font-semibold">
          Starting ₹{startingPrice}
          <span className="text-zinc-400 text-base">{" "}/hour </span>
        </p>
        <div className="mt-2 text-sm flex items-center gap-2 text-zinc-500">
          <Clock size={18}/>
          <span>{turf.openingHours}</span>
        </div>
        <button
          onClick={(e)=>{
            e.stopPropagation();
            navigate(`/turfs/${turf.id}`);
          }}
          className="mt-4 flex items-center gap-2 rounded-xl bg-lime-400 px-4 py-2.5 font-semibold text-black transition hover:bg-lime-300"
        >
          View Details
        <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default TurfCard;