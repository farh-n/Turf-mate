import {MapPin, SlidersHorizontal,ArrowDown } from "lucide-react";
import React from "react";
import { turfs } from "../../data/turf_data";
const sports = [
  "All",
  "Football",
  "Cricket",
  "Badminton",
];
const locations = [
  "All",
  ...new Set(turfs.map(turf=>turf.location))
];

interface FilterBarProps{
  selectedSport:string;
  setSelectedSport: React.Dispatch<React.SetStateAction<string>>

  selectedLocation:string;
  setSelectedLocation:React.Dispatch<React.SetStateAction<string>>

  sortBy:string;
  setSortBy:React.Dispatch<React.SetStateAction<string>>;
}

const FilterBar = ({
  selectedSport,
  setSelectedSport,
  selectedLocation,
  setSelectedLocation,
  sortBy,
  setSortBy,
}:FilterBarProps)=>{
  return(
    <section className="max-w-7xl mx-auto py-10 px-6">
      <div className="bg-white/2.5 border border-white/10 rounded-3xl p-6 ">
        <div className=" flex flex-wrap items-center gap-4">
          <h3 className="font-medium text-sm text-gray-400">Sport</h3>
          {sports.map((sport)=>(
            <button 
              key={sport}
              onClick={()=>setSelectedSport(sport)}
              className={`
                px-5 py-2 rounded-full transition-all duration-300 hover:scale-105 
                ${ selectedSport===sport?"bg-lime-400 text-black font-semibold":"bg:white/5 border border-white/10 hover:border-lime-400 hover:bg-white/10"}
                `}
            >
              {sport}
            </button>
          ))}
        </div>
        {/**Divider */}
        <div className="border-t border-white/5 my-6" />
        {/*Location and Sort */}
        <div className="mx-auto mt-4 max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-sm font-medium text-gray-400 " >Filter and Sort</h3>
          {/*Left */}
          <div className='flex flex-wrap gap-4 '>
            {/**Location */}
            <div className="relative">
              <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 "/>
              <select 
                value={selectedLocation}
                onChange={(e)=> setSelectedLocation(e.target.value)}
                className="bg-[#141414] w-72 h-12 border border-gray-700 rounded-full pl-11 pr-8 py-3 text-white outline-none appearance-none hover:border-lime-400 transition"
              >
                {locations.map((location)=>(
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
            {/**Sort */}
            <div className="relative">
              <ArrowDown className="absolute left=4 top-1/2 mx-3 -translate-y-1/2 text-gray-400 " />
              <select 
                value={sortBy}
                onChange={(e)=>setSortBy(e.target.value)}
                className="bg-[#141414]  w-72 border border-gray-700 rounded-full pl-11 pr-8 py-3 text-white outline-none appearance-none hover-border-lime-400 transition"
              >
                <option value="rating">Highest Rated</option>
                <option value='low'> Price: Low → High </option>
                <option value="high">Price: High → Low</option>
              </select>
            </div>
          </div>
          {/**More Filters  */}
          <button className="flex items-center gap-2 border border-gray-700 rounded-full px-6 py-3 text-white hover:border-lime-400 transition ">
            <SlidersHorizontal size={18} />
            More Filters
          </button>
        </div>
      </div>
      
    </section>
  );
};

export default FilterBar;