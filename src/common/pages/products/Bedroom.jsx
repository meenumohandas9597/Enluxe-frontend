import Footer from "../../components/Footer";
import Header from "../../components/Header";

const Bedroom = () => {

  const bedroomData = [
    {
      title: "Modern Bed Designs",
      desc: "Experience comfort and elegance with our fully customized cot designs crafted using premium materials.",
      images: [
        "https://www.ulcdn.net/media/collection%20and%20listing/H1_The_Best_Bedroom_Decor_Ideas_For_Your_Home_Using_Designer_Beds.jpg?1679058612",
        "https://buildingandinteriors.com/wp-content/uploads/2021/08/1414924.webp"
      ]
    },
    {
      title: "Dressing Units",
      desc: "Spacious, stylish dressing units designed to enhance the beauty and functionality of your bedroom.",
      images: [
        "https://bdinterior.net/wp-content/uploads/2021/10/dressing-unit-design-385x385.jpg",
        "https://coluxure.com/wp-content/uploads/2025/01/Dressing-Unit.webp"
      ]
    },
    {
      title: "Wardrobes",
      desc: "Premium modular wardrobes with soft-closing shutters, internal storage options, and luxury finishes.",
      images: [
        "https://dlifeinteriors.com/wp-content/uploads/2024/12/Elegant-Wardrobes-1024x768.jpeg",
        "https://s.alicdn.com/@sc04/kf/Hbfbf7a8cc72848f687706b0daec85a91T/239926747/Hbfbf7a8cc72848f687706b0daec85a91T.jpg"
      ]
    }
  ];

  return (
   <>
      <Header/>
      <div className="w-full">
  
        <section className="relative h-[60vh] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://www.spectruminteriors.co.in/wp-content/uploads/2020/04/Bedroom-8.jpg')"
          }}>
  
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
            <h1 className="text-5xl font-extrabold uppercase tracking-wide">CUSTOMIZED BEDROOM</h1>
            <p className="text-lg mt-3">For Your Dream Home</p>
          </div>
        </section>
  
        <section className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-[#7D5A47] uppercase">
            Custom-made Bedroom
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            Elevate your bedroom with fully customized furniture crafted using premium
            materials and modern design concepts. Choose from luxurious beds, wardrobes,
            and dressing units tailored to your lifestyle.
          </p>
        </section>
  
        <section className="max-w-7xl mx-auto px-6 space-y-20">
  
          {bedroomData.map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
  
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4">{item.desc}</p>
  
                <button className="text-[#7D5A47] font-semibold underline">
                  View More →
                </button>
              </div>
  
              <div className="grid grid-cols-2 gap-4">
  
                {item.images.map((img, imgIndex) => (
                  <div
                    key={imgIndex}
                    className="h-56 rounded-lg overflow-hidden shadow-lg group">
                    <img
                      src={img}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                ))}
  
              </div>
            </div>
          ))}
  
        </section>
  
        <div className="text-center mt-16 mb-20">
          <button className="px-8 py-4 bg-[#7D5A47] text-white font-bold text-lg rounded-lg shadow-lg hover:bg-[#6a4b3a] transition">
            Talk to Our Interior Design Expert
          </button>
        </div>
  
      </div>
      <Footer/>
   </>
  );
};

export default Bedroom;
