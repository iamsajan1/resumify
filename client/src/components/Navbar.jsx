import { FileSpreadsheet, User } from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../app/features/authSlice";
import toast from "react-hot-toast";
const Navbar = () => {
   const {user}=useSelector(state=>state.auth)
   const dispatch= useDispatch()
  const navigate = useNavigate();
 
  const logoutuser = () => {
    navigate("/");
    dispatch(logout())
     toast.success("LogOut Successfully");
  };

  return (
    <div className="shadow bg-white">
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-6 py-3 ml-[5%]">
        {/* Left Section: Logo + Brand Name */}
        <Link to="/" className="flex items-center space-x-2">
          <FileSpreadsheet className="h-9 w-9 text-red-600" />
          <span className="text-2xl font-bold text-red-600 tracking-tight">
            Resumify
          </span>
        </Link>

        {/* Right Section: User Greeting + Logout Button */}
        <div className="flex items-center space-x-4 mr-[5%]">
            <span>
                <User className="h-5 w-5 text-red-400" />
            </span>
          <p className="text-gray-700 font-medium max-sm:hidden">
            
            Hi, {user.name}
          </p>
          <button
            onClick={logoutuser}
            className="bg-white text-red-600 font-semibold hover:bg-red-50 border border-red-300 px-6 py-2 rounded-full transition-all duration-150 active:scale-95"
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
