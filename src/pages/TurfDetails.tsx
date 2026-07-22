import { useParams } from "react-router-dom";
import { turfs } from "../data/turf_data";
import Navbar from "../components/Home/Navbar";
import HeroSection from "../components/turfDetails/HeroSection";
import AboutSection from "../components/turfDetails/AboutSection";
import BookingCard from "../components/turfDetails/BookingCard";
import AmenetiesSection from "../components/turfDetails/AmenetiesSection";
import SportsPricing from "../components/turfDetails/SportsPricing";
import AvailableSlotsSelection from "../components/turfDetails/AvailableSlotsSelection";
import { useState } from "react";

const TurfDetails = () => {
  const {id}= useParams()
  const [selectedSlot,setSelectedSlot]= useState("");
  const turf=turfs.find((t)=>t.id===id);
  if(!turf){
    return(
      <div className="flex items-center justify-center">
        Turf Not Found Please Check your Search Query.
      </div>
    )
  }
  return(
    <main>
      <Navbar />
      <section className="pt-30">
        <HeroSection turf={turf} />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-3 items-start">
          <div className="lg:col-span-2 ">
            <AboutSection turf={turf}/>
            <SportsPricing turf={turf}/>
            <AvailableSlotsSelection turf={turf}
              selectedSlot={selectedSlot}
              setSelectedSlot={setSelectedSlot}
            />
            <AmenetiesSection turf={turf} />
          </div>

          <BookingCard turf={turf} 
            selectedSlot={selectedSlot}
          />
      </div>    
      </div>
      </section>
      
    </main>
  )
    

}
export default TurfDetails;