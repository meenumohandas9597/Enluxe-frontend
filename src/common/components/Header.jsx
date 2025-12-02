import React, { useState } from "react";
import { BiMenu, BiX } from "react-icons/bi";
import { BsChevronDown } from "react-icons/bs";
import { Link } from "react-router-dom";

const Header = () => {
    const [mobileMenu, setMobileMenu] = useState(false);
    const [mobileDropdown1, setMobileDropdown1] = useState(false);
    const [mobileDropdown2, setMobileDropdown2] = useState(false);

    return (
        <header className="w-full bg-white  shadow sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

                <Link to="/" className="text-3xl font-bold text-[#7D5A47]">Enluxe</Link>

                <nav className="hidden md:flex items-center space-x-8 text-[#7D5A47] font-medium">

                    <Link to="/" className="hover:text-black">Home</Link>

                    <div className="relative group cursor-pointer">
                        <span className="hover:text-black flex items-center">
                           <Link to="/whatWeDo"> What We Do</Link>
                            
                        </span>

                        {/* <div className="hidden group-hover:block absolute top-full left-0 bg-white shadow-lg border rounded w-48 mt-1">
                            <Link  className="block px-4 py-2 hover:bg-gray-100">Customized Interiors</Link>
                            <Link to="/whatWeDo" className="block px-4 py-2 hover:bg-gray-100">Design & Build</Link>
                        </div> */}
                    </div>

                    <div className="relative group cursor-pointer">
                        <span className="hover:text-black flex items-center">
                            Products
                            <BsChevronDown className="ml-1" size={16} />
                        </span>

                        <div className="hidden group-hover:block absolute top-full left-0 bg-white shadow-lg border rounded w-48 mt-1">
                            <Link to="/products/kitchen" className="block px-4 py-2 hover:bg-gray-100">Kitchen</Link>
                            <Link to="/products/bedroom" className="block px-4 py-2 hover:bg-gray-100">Bedroom</Link>
                            <Link to="/products/living-room" className="block px-4 py-2 hover:bg-gray-100">Living Room</Link>
                            <Link to="/products/dining-room" className="block px-4 py-2 hover:bg-gray-100">Dining Room</Link>
                        </div>
                    </div>

                    <Link to="/offers" className="hover:text-black">Offers</Link>
                    <Link to="/gallery" className="hover:text-black">Gallery</Link>
                    <Link to="/blog" className="hover:text-black">Blogs</Link>
                    <Link to="/contact" className="hover:text-black">Contact</Link>

                    <Link
                        to="/auth"
                        className="ml-4 px-4 py-2 bg-[#7D5A47] text-white rounded-lg hover:bg-white hover:text-[#7D5A47] border border-[#7D5A47]"
                    >
                        Login
                    </Link>
                </nav>

                <button
                    className="md:hidden text-[#7D5A47]"
                    onClick={() => setMobileMenu(!mobileMenu)}
                >
                    {mobileMenu ? <BiX size={28} /> : <BiMenu size={28} />}
                </button>

            </div>

            {mobileMenu && (
                <div className="md:hidden bg-[#F9F4EC] border-t text-[#7D5A47]">

                    <Link to="/" className="block px-4 py-3 ">Home</Link>

                    <button
                        onClick={() => setMobileDropdown1(!mobileDropdown1)}
                        className="w-full text-left px-4 py-3  flex justify-between items-center"
                    >
                        What We Do
                        <BsChevronDown size={18} className={`${mobileDropdown1 && "rotate-180"}`} />
                    </button>

                    {mobileDropdown1 && (
                        <div className="bg-white">
                            <Link to="/services/interiors" className="block px-6 py-2 ">Customized Interiors</Link>
                            <Link to="/services/design-build" className="block px-6 py-2 ">Design & Build</Link>
                        </div>
                    )}

                    <button
                        onClick={() => setMobileDropdown2(!mobileDropdown2)}
                        className="w-full text-left px-4 py-3  flex justify-between items-center"
                    >
                        Products
                        <BsChevronDown size={18} className={`${mobileDropdown2 && "rotate-180"}`} />
                    </button>

                    {mobileDropdown2 && (
                        <div className="bg-white">
                            <Link to="/products/kitchen" className="block px-6 py-2 ">Kitchen</Link>
                            <Link to="/products/bedroom" className="block px-6 py-2 ">Bedroom</Link>
                            <Link to="/products/living-room" className="block px-6 py-2 ">Living Room</Link>
                            <Link to="/products/dining-room" className="block px-6 py-2 ">Dining Room</Link>
                            <Link to="/products/decor" className="block px-6 py-2 ">Decorative Units</Link>
                        </div>
                    )}

                    <Link to="/offers" className="block px-4 py-3 ">Offers</Link>
                    <Link to="/gallery" className="block px-4 py-3 ">Gallery</Link>
                    <Link to="/blogs" className="block px-4 py-3 ">Blogs</Link>
                    <Link to="/contact" className="block px-4 py-3 ">Contact</Link>

                    <Link to="/login" className="block px-4 py-3">Login</Link>
                </div>
            )}
        </header>
    );
};

export default Header;
