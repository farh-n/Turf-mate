import { useParams } from "react-router-dom";
import { turfs } from "../data/turf_data";
import HeroSection from "../components/turfDeatils/HeroSection";
import AboutSection from "../components/turfDeatils/AboutSection";
import BookingCard from "../components/turfDeatils/BookingCard";

const TurfDetails = () => {
  const {id}= useParams()
  const turf=turfs.find((t)=>t.id===id);
  if(!turf){
    return(
      <div className="flex items-center justify-center">
        Turf Not Found Please Check your Search Query.
      </div>
    )
  }
  return(
    <div>
      <HeroSection turf={turf} />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-3 ">
          <div className="lg:col-span-2">
            <AboutSection turf={turf}/>
          </div>

          <div>
            <BookingCard turf={turf} />
          </div>

        </div>
      </div>
    </div>
  )
    

}
export default TurfDetails;