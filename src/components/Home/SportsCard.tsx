import {ArrowRight} from 'lucide-react';

interface SportsCardProps{
  title:string;
  image:string;
  count:number;
}

const SportsCard=({
  title,image,count
}:SportsCardProps)=>{
  return(
    <div className='group overflow-hidden rounded-3xl border border-white/10 bg-white/5 hover:border-lime-400 transition-all duration-300 '>
      {/*Image*/}
      <div className='h-56 overflow-hidden'>
        <img
          src={image}
          alt={title}
          className='h-full w-full object-contain p-8  transition-transform duration-300 group-hover:scale-110'
        />
      </div>
      {/*Content */}

      <div className='p-6'>
        <h3 className='text-2xl font-bold'>
          {title}
        </h3>
        <p className='mt-2 text-zinc-400'>
          {count}+ Available Turfs
        </p>
        <button className='mt-6 flex items-center gap-2 text-lime-400 font-semibold'>
          Explore
          <ArrowRight size={18} className='group-hover:translate-x-1 transition'/>
        </button>
      </div>
    </div>
  );
};

export default SportsCard;