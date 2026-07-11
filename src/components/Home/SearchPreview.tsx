import {
  MapPin,
  CalendarDays,
  Trophy,
  ArrowRight
} from 'lucide-react';

import SearchField from '../common/SearchField';

const SearchPreview=()=>{
  return(
    <section className='py-28 px-6'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center '>
          <h2 className='text-5xl font-bold '>Find Your Perfect Turf</h2>
          <p className='mt-5 text-zinc-400 max-w-xl mx-auto'> Search and Reserve Premium Turfs Near You.</p>
        </div>
        <div className='mt-14 bg-white/5 border border-white/10 backdrop-blur-xl rounded-[32px] p-6'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
            <SearchField
              icon={MapPin}
              label='Location'
              value='Bangalore'
            />
            <SearchField 
              icon={Trophy}
              label='Sports'
              value='Football'
            />
            <SearchField 
              icon={CalendarDays}
              label='Date'
              value='Tomorrow'
            />
            <button className='rounded-2xl bg-lime-400 text-black font-semibold flex items-center justify-center gap-3 hover:bg-lime-300 transition'>
              Search
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchPreview;