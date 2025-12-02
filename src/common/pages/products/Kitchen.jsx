import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const kitchenTypes = [
  {
    title: "Island Kitchen",
    desc: "A luxurious and functional centerpiece design that enhances spacious cooking areas and promotes seamless movement.",
    img1: "https://images.ctfassets.net/9aljq1ivr2md/6mLI1RXTPOg6MBUD252y9I/61373843af7289e7eca2c05a3f99edfb/large_kitchen_island_.jpeg?w=1200&h=630&fl=progressive&q=50&fm=jpg&bg=transparent",
    img2: "https://fancyhouse-design.com/wp-content/uploads/2024/10/A-stylish-food-prep-area-boasting-streamlined-countertops-and-floating-shelves.jpg",
  },
  {
    title: "L-Shape Kitchen",
    desc: "Perfect for efficient workflow, L-Shape kitchens maximize corner spaces and offer smooth cooking experience.",
    img1: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiiW2w04vD9P_q2w_ppghQ2UB9w2zEiBTtag&s",
    img2: "https://www.howdens.com/-/media/howdens/assets/clh_asset_products/clh_asset_levela_108418/clh_asset_levelb_25522207/clh_asset_levelc_25522209/clh_asset_leveld_25521907/ass_25547352.jpg",
  },
  {
    title: "Parallel Kitchen",
    desc: "Ideal for compact homes, providing optimized counter space and excellent movement between two opposing counters.",
    img1: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdiX8mMh5Of0XliWmSJoq0kvMTvur8y6UJ7g&s",
    img2: "https://i.pinimg.com/736x/1d/b1/6d/1db16da03b03544aaa6fc789142bda40.jpg",
  },
  {
    title: "Straight Kitchen",
    desc: "Minimal, sleek and efficient — the perfect modern layout designed for simplicity and quick accessibility.",
    img1: "https://www.ulcdn.net/media/collection%20/Affordable_Installation.jpg?1698915484",
    img2: "https://media.designcafe.com/wp-content/uploads/2021/08/27160446/space-saving-versatile-straight-kitchen-design.jpg",
  },
  {
    title: "U-Shape Kitchen",
    desc: "Spacious and highly functional, U-Shape kitchens bring everything within reach for a perfect cooking triangle.",
    img1: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBquMpt4aPQAt9ntxXO5emiwqVJisq7xSPJA&s",
    img2: "https://a.storyblok.com/f/188515/2400x1601/339e9581ad/kit_125_nougattruffle-d-p-_w_olivegrove-d-p-_w_americanoak-bt-100-lr.jpg",
  },
];

const KitchenPage = () => {
  return (
    <>
      <Header/>
      <div className="font-[Poppins]">
  
        <section className="relative h-[60vh] w-full overflow-hidden">
          <img
            src="https://www.pakitchen.com/wp-content/uploads/2025/01/Modern-Minimalist-Cabinets-for-Stylish-Contemporary-Kitchens.jpg"
            className="w-full h-full object-cover brightness-75"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <h1 className="text-white text-5xl font-extrabold drop-shadow-lg uppercase tracking-wide">
              Customized Modular Kitchen
            </h1>
            <p className="text-white text-lg mt-3 opacity-90">
              Your Dream Home Deserves The Best
            </p>
          </div>
        </section>
  
        <section className="max-w-6xl mx-auto px-6 py-12 text-center">
          <h2 className="text-3xl font-bold text-[#7D5A47] uppercase">
            Custom-Made Modular Kitchen
          </h2>
  
          <p className="mt-4 text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Discover beautifully crafted modern kitchen layouts designed to match your style and
            functionality needs. Built with premium materials, sophisticated aesthetics, and
            professional craftsmanship.
          </p>
        </section>
  
        <section className="max-w-7xl mx-auto px-6 space-y-20 pb-16">
  
          {kitchenTypes.map((item, i) => (
            <div
              key={i}
              className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {item.title}
                </h3>
  
                <p className="text-gray-600 leading-relaxed mb-4">
                  {item.desc}
                </p>
  
                <button className="text-[#7D5A47] font-semibold underline hover:text-[#5c4336] transition">
                  View More →
                </button>
              </div>
  
              <div className="grid grid-cols-2 gap-4">
                {[item.img1, item.img2].map((img, index) => (
                  <div
                    key={index}
                    className="relative h-56 rounded-lg overflow-hidden group shadow-lg"
                  >
                    <img
                      src={img}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
  
        <div className="text-center py-12">
          <button className="px-10 py-3 bg-[#7D5A47] text-white rounded-lg text-lg font-semibold shadow-xl hover:bg-[#5c4336] transition">
            Talk To Our Interior Design Expert
          </button>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default KitchenPage;
