import football from "../../assets/Sports/football.png";
import cricket from "../../assets/Sports/cricket.png";
import badminton from "../../assets/Sports/badminton.png";

import SportsCard from "./SportsCard";

const sports =[
  {
    title:"Football",
    image:football,
    count:126,
  },
  {
    title:"Cricket",
    image:cricket,
    count:84,
  },
  {
    title:"Badminton",
    image:badminton,
    count:38,
  },
];

const SportsSection=()=>{
  return(
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-5xl font-bold">
            Browse by Sport
          </h2>
          <p className="mt-5 text-zinc-400 max-w-2xl mx-auto ">
            Find premium venues for your favorite sport and reserve them instantly.
          </p>
        </div>
        {/* <div className="mt-16 flex flex-row justify-evenly md:flex-col"> */}
        <div
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sports.map((sport)=>(
            <SportsCard 
              key={sport.title}
              title={sport.title}
              image={sport.image}
              count={sport.count}
            />
          ))}
        </div>

      </div>

    </section>
  );
};
export default SportsSection;
