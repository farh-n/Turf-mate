export interface Sports{
  sport:string;
  pricePerHour:number;
}
export interface Turf{
  id:string;
  name:string;
  description:string;
  images:string[];
  location:string;
  offerings:Sports[];
  rating:number;
  openingHours:string;
  amenities:string[];
}