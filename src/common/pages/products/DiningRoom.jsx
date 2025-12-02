import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const DiningRoom = () => {
  const diningItems = [
    {
      title: "Bar Counter",
      description:
        "Premium bar counters crafted with modern materials and elegant finishes, perfectly designed to elevate your dining experience.",
      images: [
        "https://i.pinimg.com/736x/f7/ed/77/f7ed77511ed05b97d2519d8c12c325a4.jpg",
        "https://i.pinimg.com/736x/90/fd/e6/90fde6bbcf3dc48ad0a0c4c30ccceaeb.jpg",
      ],
    },
    {
      title: "Crockery Shelf",
      description:
        "Beautifully crafted crockery shelves with smart storage, lighting options, and customizable layouts to match your interiors.",
      images: [
        "https://i.pinimg.com/736x/e0/b0/12/e0b0128c7409499b47c19258a85a6284.jpg",
        "https://i.pinimg.com/736x/8d/6c/d8/8d6cd81f45b39627bc49c6a32956543b.jpg",
      ],
    },
    {
      title: "Dining Table",
      description:
        "Elegant dining tables designed with durable materials, ergonomic comfort, and timeless aesthetics suitable for all home styles.",
      images: [
        "https://i.pinimg.com/736x/06/30/2b/06302b52ed348edbb34603641726d6a8.jpg",
        "https://i.pinimg.com/736x/32/c0/4d/32c04d253dab0815bd6820f0f2e7831b.jpg",
      ],
    },
    {
      title: "Dining Chairs",
      description:
        "Comfort-focused dining chairs with premium cushioning, contemporary silhouettes, and elegant fabric options.",
      images: [
        "https://i.pinimg.com/736x/9d/4c/32/9d4c32cc35b0af811a3bc4cb1cedf6ba.jpg",
        "https://i.pinimg.com/736x/6f/58/c6/6f58c6b170af0cbd242a9f04cdd0f1c5.jpg",
      ],
    },
    {
      title: "Wash Unit",
      description:
        "Aesthetic wash units that combine seamless design, functionality, storage, and premium materials.",
      images: [
        "https://i.pinimg.com/736x/fd/f4/0d/fdf40d1c0a3eb2d6ac6b1f6b9b0f7f24.jpg",
        "https://i.pinimg.com/736x/8a/13/34/8a1334268bbf8c892ec2f0eaf3a7305a.jpg",
      ],
    },
  ];

  return (
    <>
      <Header/>
      <div className="w-full">
        <section className="w-full h-[70vh] bg-cover bg-center relative"
          style={{
            backgroundImage: "url('https://i.pinimg.com/736x/a8/10/df/a810df12ff17d4906efef01951ed2453.jpg')",
          }}>
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-wide uppercase">
                Customized Dining Room
              </h1>
              <p className="text-lg md:text-2xl mt-4 font-light">
                For Your Modern Lifestyle
              </p>
            </div>
          </div>
        </section>
  
        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-[#7D5A47] mb-3 uppercase">
            Custom-Made Dining Room
          </h2>
  
          <p className="text-gray-700 leading-relaxed max-w-3xl">
            Explore beautifully crafted dining room solutions tailored to modern lifestyles.
            From elegant dining tables to premium crockery shelves, each design blends aesthetics
            with smart functionality to create the perfect dining experience.
          </p>
        </section>
  
        <section className="max-w-7xl mx-auto px-6 pb-20">
          {diningItems.map((item, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20 items-start">
  
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
  
                <button className="px-6 py-2 bg-[#7D5A47] text-white rounded-lg shadow hover:bg-[#6c4c3c] transition">
                  View More
                </button>
              </div>
  
              <div className="grid grid-cols-2 gap-4">
                {item.images.map((img, idx) => (
                  <div key={idx} className="overflow-hidden rounded-lg shadow-lg">
                    <img
                      src={img}
                      alt={item.title}
                      className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
  
        <div className="text-center pb-20">
          <button className="px-10 py-3 bg-[#7D5A47] text-white font-semibold text-lg rounded-lg shadow-lg hover:bg-[#6c4c3c] transition">
            Talk to Our Interior Design Expert
          </button>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default DiningRoom;
