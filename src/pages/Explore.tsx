import {useState} from "react";
import Navbar from "../components/Home/Navbar";
import Footer from "../components/layout/Footer";
import { turfs } from "../data/turf_data";
import { filterAndSortTurfs } from "../utils/filterAndSortTurfs";

import ExploreHeader from "../components/explore/ExploreHeader";
import FilterBar from "../components/explore/FilterBar";
import SearchBar from "../components/explore/SearchBar";
import TurfGrid from "../components/explore/TurfGrid";
import EmptyState from "../components/explore/EmptyState";


const Explore = () => {
  const [searchText,setSearchText]=useState('');
  const [selectedSport,setSelectedSport]= useState("All");
  const [selectedLocation,setSelectedLocation] = useState("All");
  const [sortBy,setSortBy]=useState("rating")

  const visibleTurfs=filterAndSortTurfs({
    turfs,
    searchText,
    selectedSport,
    selectedLocation,
    sortBy,
  });
  
  return(
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0b0b0b] text-white">
        <ExploreHeader />
        <SearchBar 
          searchText={searchText}
          setSearchText={setSearchText}
        />
        <FilterBar 
          selectedSport={selectedSport}
          setSelectedSport={setSelectedSport}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
        
        {visibleTurfs.length > 0? (
          <TurfGrid 
          turfs={visibleTurfs}
        />
        ): (<EmptyState />)}
        
      </main>
      <Footer />
    </>
  );
};
export default Explore;