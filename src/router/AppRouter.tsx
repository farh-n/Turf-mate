import { BrowserRouter, Routes,Route } from "react-router-dom";

import Home from "../pages/Home";
import Explore from "../pages/Explore";
import TurfDetails from "../pages/TurfDetails";
import Booking from "../pages/Booking";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";

const AppRouter =()=>{
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/explore' element={<Explore />} />
        <Route path='/turfs/:id' element={<TurfDetails />} />
        <Route path='/booking/:id' element={<Booking />} />
        <Route path= '/login' element ={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/prfile' element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;