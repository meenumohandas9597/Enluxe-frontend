import React from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";

const offerPackages = [
  {
    name: "ESSENTIAL",
    size: "2BHK",
    originalPrice: "₹ 8.85 Lac",
    offerPrice: "₹ 6.37 Lac*",
    description: "Essential woodwork for a 2BHK home. Includes basic kitchen, wardrobes, and necessary living room furniture.",
    image: "https://dlifeinteriors.com/wp-content/uploads/2023/06/PackageOff1.jpg", 
    details: ["Foyer shoe rack unit", "Modular Kitchen cabinets", "Master Bedroom wardrobe and bed", "Guest Bedroom wardrobe"],
    color: "bg-green-500",
  },
  {
    name: "ELEGANZA",
    size: "3BHK",
    originalPrice: "₹ 15.84 Lac",
    offerPrice: "₹ 11.41 Lac*",
    description: "Detailed woodwork for a 3BHK home. Features premium materials, accessories, and increased customization options.",
    image: "https://dlifeinteriors.com/wp-content/uploads/2023/06/PackageOff2.jpg",
    details: ["Premium TV display unit", "6-seater Dining set", "Study table unit", "Kitchen with Hettich accessories"],
    color: "bg-red-600",
  },
  {
    name: "ELEGANZA PLUS",
    size: "3BHK Luxury",
    originalPrice: "₹ 24.03 Lac",
    offerPrice: "₹ 16.82 Lac*",
    description: "Full woodwork & beautifications for a 3BHK. Includes luxury finishes, additional units, and complete customization.",
    image: "https://dlifeinteriors.com/wp-content/uploads/2023/06/PackageOff3.jpg",
    details: ["Custom-made Living-dining partition", "King size bed with storage", "Complete wallpaper work", "Premium blinds"],
    color: "bg-blue-600",
  },
];

const OfferCard = ({ name, size, originalPrice, offerPrice, description, image, details, color }) => (
  <div className="flex flex-col bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden transform hover:shadow-2xl transition duration-300">
    <div className="relative h-60 overflow-hidden">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className={`absolute top-0 right-0 p-2 text-white font-bold text-lg rounded-bl-lg ${color}`}>
        {size} Package
      </div>
    </div>
    
    <div className="p-6 flex flex-col ">
      <h3 className={`text-3xl font-extrabold mb-1 text-center `}>
        {name}
      </h3>
      
      <div className="text-center my-4">
        <p className="text-sm text-gray-500 line-through">Original Price: {originalPrice}</p>
        <p className="text-4xl font-black text-red-600">
          {offerPrice}
        </p>
        <p className="text-xs text-gray-700 mt-1">*Woodwork only, GST extra. Price is subject to unit size.</p>
      </div>

      <p className="text-gray-600 text-sm mb-4 text-center">
        {description}
      </p>

      <ul className="list-disc list-inside text-sm text-gray-700 mb-6 space-y-1">
        <h4 className="font-semibold mt-4">Key Inclusions:</h4>
        {details.slice(0, 3).map((detail, idx) => (
            <li key={idx} className="text-left">{detail}</li>
        ))}
       
      </ul>

      <button className={`w-full py-3 mt-auto font-semibold text-[#7D5A47] border border-[#7D5A47] rounded-md transition-colors bg-white hover:opacity-90`}>
        Contact Us For More Details
      </button>
    </div>
  </div>
);

function Offers () {
  return (
   <>
   <Header/>
        <div className="min-h-screen bg-white">
          
        
    
    
          <div
            className="relative h-80 md:h-96 bg-cover bg-center flex items-center"
            style={{ 
              backgroundImage: "url('https://www.marthastewart.com/thmb/JSJwSMsolMumuoCAHHIjICbzYgs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/BradRamseyInteriors_credit_CarolineSharpnack-dee35c1fab554898af7c549697c2f592.jpg')",
              backgroundPosition: 'center 60%' 
            }}
          >
            <div className="absolute inset-0 bg-black/50"></div> 
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left z-10">
              <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
                Home Interior Packages
              </h1>
              <p className="text-white text-xl md:text-3xl font-semibold mt-2 drop-shadow-lg">
                Buy Direct - Get **30% Discount** on Offer Packages
              </p>
            </div>
          </div>
    
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Premium Interior Package Offers
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              We offer three core, customizable packages designed to provide a hassle-free, **100% customized** interior solution within your budget. Our packages guarantee **premium quality** materials and **on-time delivery** directly from our own factory.
            </p>
          </div>
    
          <hr className="max-w-7xl mx-auto border-gray-200" />
    
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {offerPackages.map((pkg, idx) => (
                <OfferCard key={idx} {...pkg} />
              ))}
            </div>
          </div>
          
          <div className="bg-gray-100 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-10">
                    Our Hassle-Free Project Process
                </h2>
                <div className="flex flex-col md:flex-row justify-between items-start space-y-8 md:space-y-0 md:space-x-8">
                    <div className="flex-1">
                        <div className="w-16 h-16 rounded-full bg-[#7D5A47] text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
                        <h3 className="font-bold text-xl mb-2">Consultation & Estimate</h3>
                        <p className="text-gray-600 text-sm">Talk to our designer and get a free initial estimate based on your space and requirements.</p>
                    </div>
                    <div className="flex-1">
                        <div className="w-16 h-16 rounded-full bg-[#7D5A47] text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
                        <h3 className="font-bold text-xl mb-2">Design & Approval</h3>
                        <p className="text-gray-600 text-sm">Detailed 2D/3D drawings are created and finalized with your complete approval.</p>
                    </div>
                    <div className="flex-1">
                        <div className="w-16 h-16 rounded-full bg-[#7D5A47] text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
                        <h3 className="font-bold text-xl mb-2">Production & Delivery</h3>
                        <p className="text-gray-600 text-sm">Production starts at our own factory, ensuring high quality and material delivery within 15 working days.</p>
                    </div>
                    <div className="flex-1">
                        <div className="w-16 h-16 rounded-full bg-[#7D5A47] text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
                        <h3 className="font-bold text-xl mb-2">Execution & Handover</h3>
                        <p className="text-gray-600 text-sm">Installation begins immediately, leading to a tension-free, on-time project handover.</p>
                    </div>
                </div>
                
                <a href="#" className="inline-block mt-12 px-10 py-4 text-lg font-bold bg-[#7D5A47] text-white  hover:bg-white hover:text-[#7D5A47] border border-[#7D5A47] transition-colors rounded-full shadow-lg">
                    Book a Free Consultation Now
                </a>
            </div>
          </div>
          
         
    
        </div>
        <Footer/>
   </>
  );
};

export default Offers;