import {
  MapPin,
  ShieldCheck,
  Zap,
  BadgeIndianRupee
} from 'lucide-react';

const features=[
  {
    icon: MapPin,
    title: 'Top Locations',
    subtitle: '50+ Locations across India'
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Secure Booking',
    subtitle: '100% Verified'
  },
  {
    icon: Zap,
    title: 'Instant Booking',
    subtitle: 'Book in Seconds'
  },
  {
    icon: BadgeIndianRupee,
    title: 'Best Prices',
    subtitle: 'No Hidden Charges'
  }
];

const FeatureStrip = () => {
  return (
    <section className='relative -mt-24 z-20 px-6'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 rounded-[32px] bg-white/5 backdrop-blur-2xl border border-white/10 overflow-hidden shadow-[0_0_50px_rgba(163,230,53,0.08)]'>
          {features.map((feature)=>{
            const Icon=feature.icon;
            return(
              <div key={feature.title} 
                className='p-8 border-b lg:border-b-0 lg:border-r border-white/10 hover:bg-white/5 transition-all duration-300 '              
              >
                <div className='flex items-center gap-4'>
                  <div className='w-14 h-14 rounded-full bg-lime-400/10 border border-lime-100/20 flex items-center justify-center '>
                  <Icon size={28} className='text-lime-400'/>
                  </div>
                  <div>
                    <h3 className='font-semibold text-lg'>{feature.title}</h3>
                    <p className='text-zinc-400 mt-1'>{feature.subtitle}</p>
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default FeatureStrip;