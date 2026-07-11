import {
  Mail,Phone,MapPin
} from "lucide-react";
import {FaFacebook,FaInstagram,FaTwitter,FaLinkedin} from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const Footer =()=>{
  return(
    <footer className="border-t border-white/10 bg-[#090909] mt-28" >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/*Logo */}
          <div>
            <h2 className="text-3xl font-bold">
              Turf
              <span className="text-lime-400">Mate</span>
            </h2>
            <p className='mt-6 text-zinc-400 leading-7'>
              Book premium Football, Badminton, and Cricket turfs across India with a fast and secure Experience.  
            </p>
            <div className="flex gap-4 mt-8 ">
              <a href='#' className="p-3 rounded-full bg-white/5 hover:bg-lime-400 hover:text-black transition">
                <FaFacebook size={18} />
              </a>
              <a href='#' className="p-3 rounded-full bg-white/5 hover:bg-lime-400 hover:text-black transition">
                <FaInstagram size={18} />
              </a>
              <a href='#' className="p-3 rounded-full bg-white/5 hover:bg-lime-400 hover:text-black transition">
                <FaTwitter size={18} />
              </a>
              <a href='#' className="p-3 rounded-full bg-white/5 hover:bg-lime-400 hover:text-black transition">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-xl ">Quick Links</h3>
            <div className="flex flex-col ap-4 mt-6">
              <NavLink to='/'>Home</NavLink>
              <NavLink to='/explore'>Explore</NavLink>
              <NavLink to='/sports'>Sports</NavLink>
              <NavLink to='/faq'>FAQs</NavLink>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-xl">Sports</h3>
            <div className="flex flex-col gap-4 mt-6">
              <p>Football</p>
              <p>Cricket</p>
              <p>Badminton</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-xl">Contact Us</h3>
            <div className="flex flex-col gap-4 mt-6">
              <div className="flex gap-3">

                <Mail
                  className="text-lime-400"
                  size={20}
                />

                <span className="text-zinc-400">
                  support@turfmate.com
                </span>

              </div>

              <div className="flex gap-3">

                <Phone
                  className="text-lime-400"
                  size={20}
                />
                <span className="text-zinc-400">
                  +91 98765 43210
                </span>

              </div>

              <div className="flex gap-3">

                <MapPin
                  className="text-lime-400"
                  size={20}
                />

                <span className="text-zinc-400">
                  Bangalore, India
                </span>

              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-400">© 2026 TurfMate. All rights reserved.</p>
          <div className="flex gap-8">
            <NavLink to="/">
              Privacy Policy
            </NavLink>

            <NavLink to="/">
              Terms & Conditions
            </NavLink>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;