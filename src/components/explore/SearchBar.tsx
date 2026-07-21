import { Search } from "lucide-react";
import React from "react";

interface SearchBarProps{
  searchText:string;
  setSearchText: React.Dispatch< React.SetStateAction<string>>;
}
const SearchBar=({
  searchText,
  setSearchText
}:SearchBarProps)=>{
  return(
    <section className="px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
          <Search size={22} className="text-lime-400"/>
          <input 
            type="text"
            placeholder="Search by turf name.."
            value={searchText}
            onChange={(e)=>setSearchText(e.target.value)}
            
            className="w-full bg-transparent outline-none placeholder:text-lime-400"
          />
        </div>
      </div>
    </section>
  );
};

export default SearchBar;
