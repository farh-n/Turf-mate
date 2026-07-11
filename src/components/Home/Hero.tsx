import hero from "../../assets/hero.png";

const Hero = () => {
  return (
    <section
      className="
      relative
      min-h-screen
      pb-40
      flex
      items-center
      justify-center
      overflow-hidden
      "
    >
      {/* Background */}

      <img
        src={hero}
        alt="Hero"
        className="
        absolute
        inset-0

        w-full
        h-full

        object-cover
      "
      />

      {/* Dark Overlay */}

      <div
        className="
        absolute
        inset-0
        bg-black/70
      "
      />

      {/* Content */}

      <div className="relative pt-44 md:pt-44 z-10 max-w-7xl mx-auto h-full px-6">

        <div className="grid lg:grid-cols-2 items-center h-full gap-16">

          {/* Left */}

          <div>

            <span className="inline-flex px-5 py-2 rounded-full bg-lime-400/10 border border-lime-400/20 text-lime-300">

              India's Premium Turf Booking Platform

            </span>

            <h1 className="mt-8 text-6xl lg:text-7xl font-black leading-none">

              Book Your Next

              <span className="block text-lime-400 mt-2">

                Match Instantly

              </span>

            </h1>

            <p className="mt-8 text-xl text-zinc-300 leading-8 max-w-xl">

              Discover premium football, cricket and badminton venues near you.
              Reserve your turf in seconds.

            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <button className="px-8 py-4 rounded-full bg-lime-400 text-black font-semibold hover:scale-105 transition">

                Explore Turfs →

              </button>

              <button className="px-6 py-1 rounded-full border border-white/20 hover:border-lime-400 transition">

                Watch Demo

              </button>

            </div>
          </div>

        </div>

      </div>
    </section >
  );
};

export default Hero;