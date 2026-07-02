import hero from "../../assets/hero.png";

const Hero = () => {
  return (
    <section
      className="
      relative
      h-screen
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

      <div
        className="
        relative
        z-10

        max-w-4xl

        text-center

        px-6
      "
      >
        <span
          className="
          px-5
          py-2

          rounded-full

          bg-lime-400/20

          text-lime-300

          border
          border-lime-400/20
        "
        >
          India's Premium Turf Booking Platform
        </span>

        <h1
          className="
          mt-8

          text-5xl

          md:text-7xl

          font-extrabold

          leading-tight
        "
        >
          Book Your Next

          <span className="block text-lime-400">
            Match Instantly
          </span>
        </h1>

        <p
          className="
          mt-6

          text-zinc-300

          text-lg

          max-w-2xl

          mx-auto
        "
        >
          Discover football, cricket and badminton arenas near you.
          Reserve your favorite turf within seconds.
        </p>

        <div
          className="
          mt-10

          flex

          justify-center

          gap-4

          flex-wrap
        "
        >
          <button
            className="
            px-8
            py-4

            rounded-full

            bg-lime-400

            text-black

            font-semibold

            hover:scale-105

            transition
          "
          >
            Explore Turfs
          </button>

          <button
            className="
            px-8
            py-4

            rounded-full

            border

            border-white/20

            bg-white/5

            backdrop-blur-lg

            hover:bg-white/10

            transition
          "
          >
            Learn More
          </button>

        </div>

      </div>

    </section>
  );
};

export default Hero;