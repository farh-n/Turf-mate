import type { Turf } from "../types/turf";

interface FilterOptions{
  turfs:Turf[];
  searchText:string;
  selectedSport:string;
  selectedLocation:string;
  sortBy:string;
}

export function filterAndSortTurfs({
  turfs,
  searchText,
  selectedSport,
  selectedLocation,
  sortBy,
}:FilterOptions):Turf[]{
  const filteredTurfs=turfs.filter((turf)=>{
    const matchesSearch= 
      turf.name
      .toLowerCase()
      .includes(searchText.toLowerCase()) || 
      turf.location.toLowerCase().includes(searchText.toLowerCase());
    
    const matchesSport=
      selectedSport === "All" || 
      turf.offerings.some(
        offering=> offering.sport===selectedSport
      );
      
    const matchesLocation = 
      selectedLocation === "All" ||
      turf.location === selectedLocation;
    


    return (matchesSearch && matchesSport && matchesLocation);
  });

  const sortedTurfs=[...filteredTurfs];
  if(sortBy === "rating"){
    sortedTurfs.sort((a,b)=>b.rating-a.rating);
  }
  if(sortBy === "low"){
    sortedTurfs.sort((a,b)=>{
      const priceA=Math.min(
        ...a.offerings.map(o=>o.pricePerHour)
      );
      const priceB=Math.min(
        ...b.offerings.map(o=>o.pricePerHour)
      );
      return priceA-priceB;
    });
  }
  if(sortBy === "high"){
    sortedTurfs.sort((a,b)=>{
      const priceA=Math.min(
        ...a.offerings.map(o=>o.pricePerHour)
      );
      const priceB=Math.min(
        ...b.offerings.map(o=>o.pricePerHour)
      );
      return priceB-priceA;
    });
  }
  return sortedTurfs;

}