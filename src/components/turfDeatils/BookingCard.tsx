import type { Turf } from "../../types/turf";

interface BookingCardProps{
  turf:Turf;
}

const BookingCard = ({turf}:BookingCardProps)=>{
  return(
    <div className="items-center">
      Booking card
      {turf.offerings.map((offering)=>offering.pricePerHour)}
    </div>
  )
}

export default BookingCard;