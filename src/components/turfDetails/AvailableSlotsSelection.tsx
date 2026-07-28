import type React from "react";
import type { Turf } from "../../types/turf";
import { generateTimeSlots } from "../../utils/generateTimeSlots";


interface AvailableSlotsSelectionProps{
  turf:Turf;
  selectedSlot:string;
  setSelectedSlot:React.Dispatch<React.SetStateAction<string>>;
}

const AvailableSlotsSelection=({
  turf,
  selectedSlot,
  setSelectedSlot,
}:AvailableSlotsSelectionProps)=>{
  const slots = generateTimeSlots(turf.openingHours);
  return(
    <section>
      <div>
        <h2 className="text-2xl font-bold ">Available Slots</h2>
        <p>Choose your preferred Booking time</p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border border-white/10 rounded-xl p-5 mb-8 ">
          {slots.map((slot)=>(
            <button 
              key={slot}
              onClick={()=>setSelectedSlot(slot)}
              className={`rounded-2xl font-medium text-center border p-4 transition-all duration-200 
                ${selectedSlot===slot ? "bg-lime-500 text-black border-lime-400 shadow-lg "
                  : "bg-white/5 border-white/10 hover:border-lime-500 hover:bg-white/10"
                }
              `}
            >
              {slot}
            </button>
          ))}
        </div>
        
      </div>
    </section>
  )
}

export default AvailableSlotsSelection;