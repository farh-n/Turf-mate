import{
  Search,
  CalendarClock,
  CircleCheckBig,
}from 'lucide-react';

const steps =[
  {
    number:'01',
    title:'Search',
    description:"Find Football, Cricket or Badminton Turfs near your Location",
    icon:Search
  },

  {
    number:'02',
    title:'Choose Slot',
    description:"Select your preferred date and available time slot",
    icon:CalendarClock
  },
  {
    number:'03',
    title:'Play',
    description:"Confirm your Booking and enjoy your game",
    icon:CircleCheckBig
  },
];


const HowItWorks=()=>{
  return(
    <section className='py-28 px-6'>
      <div className="max-w-7xl mx-auto">
        <div className='text-center'>
          <h2 className='text-5xl font-bold'>
            How It Works
          </h2>
          <p className='mt-5 text-zinc-400 max-w-2xl mx-auto'>
            Reserve your favorite Sports venue in just  three simple steps.
          </p>
        </div>

        <div className='mt-20 grid grid-cols-1 md:grid-cols-3 gap-10'>
          {steps.map((step)=>{
            const Icon=step.icon;
            return(
              <div 
                key={step.number}
                className='bg-white/5 border border-white/10 rounded-3xl p-8 text-center'
              >
                <div className='w-16 h-16 mx-auto rounded-full bg-lime-400/10 border border-lime-400/20 flex items-center justify-center'>
                <Icon size={30} className='text-lime-400'/>
                </div>
                <p className='mt-6 text-lime-400 font-semibold'>
                  Step {step.number}
                </p>
                <h3 className='mt-3 text-2xl font-bold'>
                  {step.title}
                </h3>
                <p className='mt-4 text-zinc-400 leading-7'>
                  {step.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;