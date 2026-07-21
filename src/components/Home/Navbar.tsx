import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Explore', href: '/explore' },
  { name: 'Sports', href: '#' },
  { name: 'Contact', href: '#' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 px-8 lg:px-12 pt-6">
        <nav
          className="
            max-w-7xl
            mx-auto
            px-10 lg:px-12
            h-20
            rounded-full
            flex
            items-center
            justify-between
            rounded-2xl
            bg-black/40
            backdrop-blur-2xl
            border border-white/10
            shadow-[0_0_30px_rgba(163,230,53,0.08)]
          "
        >
          {/* Logo */}

          <div className="flex items-center gap-4">

            <div
              className="
              w-12
              h-12
              rounded-full
              bg-lime-400
              flex
              items-center
              justify-center
              text-black
              font-bold
            ">
              T
            </div>

            <h1 className="text-2xl font-bold tracking-tight">

              Turf

              <span className="text-lime-400">
                Mate
              </span>

            </h1>

          </div>

          {/* Desktop Navigation */}

          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-zinc-300 hover:text-lime-400 transition duration-300 relative after:absolute after:left-0 after:-bottom-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-lime-400 after:transition-all "
              >
                {item.name}
              </a>
            ))}
          </div>

        {/* Right Side */}

        <div className="hidden lg:flex items-center gap-5">

          <button
            className="
            w-12
            h-12
            p-3
            rounded-full
            bg-white/5
            border
            border-white/10
            hover:border-lime-400
            transition
            flex 
            items-center justify-center
          "
          >
            <Search size={18} />
          </button>

          <button
            className="
            px-7
            py-3.5
            rounded-full
            border
            border-white/15
            bg-white/5
            hover:bg-white/10
            hover:border-lime-400
            transition-all
            duration-300
          "
          >
            Login
          </button>

           <button
              className="
              px-8
              py-3.5
              rounded-full
              bg-lime-400
              text-black
              font-semibold
              hover:scale-105
              hover:bg-lime-300
              transition-all
              duration-300
            "
            >
              Sign Up
            </button>
        </div>

        {/* Mobile */}

        <button 
        className="md:hidden"
        onClick={()=> setMobileOpen(!mobileOpen)}
        >
          {mobileOpen?<X />:<Menu />}
        </button>

      </nav>
    </header >
    {/*Mobile Menu*/}
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          initial={{opacity:0,y: -20}}
          animate={{opacity:1,y:0}}
          exit={{opacity:0,y:-20}}
          className="
          md:hidden
          fixed
          mt-10
          top-20
          left-4
          right-4
          rounded-3xl
          bg-black/90
          backdrop-blur-xl
          border
          border-white/10
          p-8
          z-40
          "
          >
            <div className='flex flex-col gap-6'>
              {navLinks.map((item)=>(
                <NavLink
                  key={item.name}
                  to={item.href}
                  className= {({isActive})=> `py-4 px-2 text-lg border-b border-white/10 transition-all ${ isActive ? "text-lime-400" : "hover:text-lime-400 hover:translate-x-2"}`
                  }
                > {item.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
      )}
    </AnimatePresence>
    </>
  );
};

export default Navbar;