import { Menu, Search } from "lucide-react";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav
        className="
        max-w-7xl
        mx-auto
        mt-5
        px-6
        py-4

        flex
        items-center
        justify-between

        rounded-2xl

        bg-white/5
        backdrop-blur-xl

        border
        border-white/10

        shadow-xl
      "
      >
        {/* Logo */}

        <h1 className="text-2xl font-bold tracking-wide">
          Turf<span className="text-lime-400">Mate</span>
        </h1>

        {/* Desktop Navigation */}

        <div className="hidden md:flex items-center gap-8">

          <a
            href="#"
            className="hover:text-lime-400 transition"
          >
            Home
          </a>

          <a
            href="#"
            className="hover:text-lime-400 transition"
          >
            Explore
          </a>

          <a
            href="#"
            className="hover:text-lime-400 transition"
          >
            Sports
          </a>

          <a
            href="#"
            className="hover:text-lime-400 transition"
          >
            Contact
          </a>

        </div>

        {/* Right Side */}

        <div className="hidden md:flex items-center gap-3">

          <button
            className="
            p-3
            rounded-full
            bg-zinc-800
            hover:bg-zinc-700
            transition
          "
          >
            <Search size={18} />
          </button>

          <button
            className="
            px-5
            py-2.5

            rounded-full

            bg-lime-400
            text-black
            font-semibold

            hover:scale-105
            transition
          "
          >
            Login
          </button>

        </div>

        {/* Mobile */}

        <button className="md:hidden">
          <Menu />
        </button>

      </nav>
    </header>
  );
};

export default Navbar;