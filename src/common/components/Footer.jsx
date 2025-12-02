import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#4d372c] text-white mt-12 ">
      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-4 grid-cols-2 md:px-4 gap-8">

        <div>
          <h2 className="text-xl font-bold mb-4">Enluxe</h2>
          <p className="text-sm text-white/80">
            Enluxe is a modern interior design company creating stylish, functional, and beautiful spaces tailored to your lifestyle.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Services</h3>
          <ul className="space-y-2">
            <li><Link to="/services/interiors" className="hover:underline">Customized Interiors</Link></li>
            <li><Link to="/services/design-build" className="hover:underline">Design & Build</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Products</h3>
          <ul className="space-y-2">
            <li><Link to="/products/kitchen" className="hover:underline">Kitchen</Link></li>
            <li><Link to="/products/bedroom" className="hover:underline">Bedroom</Link></li>
            <li><Link to="/products/dining-room" className="hover:underline">Dining Room</Link></li>
            <li><Link to="/products/living-room" className="hover:underline">Living Room</Link></li>
            <li><Link to="/products/decor" className="hover:underline">Decorative Units</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <p className="text-sm mb-4">
            123 Enluxe Street<br />
            Design City, DC 45678<br />
            info@enluxe.com
          </p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-gray-300"><FaFacebookF /></a>
            <a href="#" className="hover:text-gray-300"><FaInstagram /></a>
            <a href="#" className="hover:text-gray-300"><FaTwitter /></a>
            <a href="#" className="hover:text-gray-300"><FaLinkedinIn /></a>
          </div>
        </div>

      </div>

      <div className="bg-[#382922] text-center text-sm py-4">
        &copy; {new Date().getFullYear()} Enluxe. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
