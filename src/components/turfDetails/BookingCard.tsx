import type { Turf } from "../../types/turf";
import {Clock} from "lucide-react";
import {useState} from "react";


interface BookingCardProps{
  turf:Turf;
  selectedSlot:string;
}

const BookingCard = ({turf,selectedSlot}:BookingCardProps)=>{
  const [selectedSport,setSelectedSport]=useState(turf.offerings[0].sport);
  const [selectedDate,setSelectedDate]=useState("");
  const selectedOffering = turf.offerings.find((offering)=>offering.sport===selectedSport);
  return(
    <aside className="sticky top-24 rounded-2xl border border-white/10 b-white/5 p-6">
      <div>
        <p className="p-2 text-sm text-gray-400 ">
          Select Sport
        </p>
        <select 
          value={selectedSport}
          onChange={(e)=>setSelectedSport(e.target.value)}
          className=" w-full rounded-lg border border-white/10 bg-[#1a1a1a] px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
        >
          {turf.offerings.map((offering)=>(
            <option 
              key={offering.sport}
              value={offering.sport}
            >
              {offering.sport}
            </option>
          ))}
        </select>
        
        <p className="p-4 text-sm text-gray-400">Select Date</p>
        <input 
          type="date"
          value={selectedDate}
          onChange={(e)=>setSelectedDate(e.target.value)}
          className="w-full mt-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
          min={new Date().toISOString().split("T")[0]}
        />
        <div className=" mt-4 rounded-xl border bg-white/5 border-white/10">
          <p className="p-2 text-sm text-gray-400">
            Selected Time Slot 
          </p>
          <p className=" font-medium p-4 mx-5">
            {selectedSlot || "Please Select a Time Slot"}
          </p>
        </div>
        
        
        

        <h2 className="mt-4 text-4xl font-bold">
          ₹{selectedOffering?.pricePerHour}
          <span className="text-lg text-gray-400">
            /hr
          </span>
        </h2>
      </div>
      <hr className="my-6 border-white/10"/>

      <div className="flex items-center gap-3">
        <Clock size={20} className="text-lime-400"/>
        <div>
          <p className="text=sm text-gray-400">Open</p>
          <p className="font-medium">{turf.openingHours}</p>

        </div>
      </div>
      <button 
        disabled={!selectedSlot}
        className={`mt-8 w-full rounded-xl py-3 font-semibold  transition  
          ${
            selectedSlot
            ?'text-black bg-lime-500 hover:bg-lime-400'
            :'bg-gray-700 text-gray-400 cursor-not-allowed'
          }
       `}>
        Book Now
      </button>

    </aside>
  )
}

export default BookingCard;