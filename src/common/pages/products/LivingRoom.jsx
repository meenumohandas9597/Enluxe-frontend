import React from 'react'
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const LivingRoom = () => {
  const items = [
    {
      title: "Bookshelves",
      desc: "Elegant and functional bookshelves designed to enhance your living room aesthetics while providing organized storage for your favorite books and décor items.",
      images: [
        "https://www.bhg.com/thmb/vCn26Pi3W9TcXhv1W5B9sged5p0=/4000x0/filters:no_upscale():strip_icc()/KrywickiInteriorDesign_092419_04-ab4ce1758ddf4621ae313967fcd4010d.jpg",
        "https://images-cdn.ubuy.co.in/67ccb229c8bee20d505cca18-ironck-5-tiers-industrial-bookcases-and.jpg"
      ]
    },
    {
      title: "Center Tables",
      desc: "Stylish and durable center tables crafted with premium materials to perfectly complement your sofa and overall living room layout.",
      images: [
        "https://m.media-amazon.com/images/I/81pCzT-R2nL._AC_UF894,1000_QL80_.jpg",
        "https://easycraft.in/cdn/shop/files/Black-base-PVD-coated-white-marble-top-center-table.jpg?v=1708529018"
      ]
    },
    {
      title: "Chairs",
      desc: "Comfortable and modern chairs designed to elevate your seating experience while maintaining an elegant visual appeal.",
      images: [
        "https://ouchcart.com/cdn/shop/products/Hendrix_Upholstered_Barrel_Chair_8_fd06884e-ed68-48ea-86b8-996c4b9cf1be.webp?v=1721373747&width=700",
        "https://www.orangetree.in/cdn/shop/files/KinoLoungeChairNatural1.jpg?v=1722850333"
      ]
    },
    {
      title: "LCD Display Unit",
      desc: "Smart and space-efficient LCD display units designed to perfectly organize your entertainment area.",
      images: [
        "https://5.imimg.com/data5/SELLER/Default/2023/12/371306240/SE/ZG/EV/42148590/lcd-display-panel-500x500.png",
        "https://i.pinimg.com/1200x/ef/67/9d/ef679d314236a70bb46c7f907f39ff75.jpg"
      ]
    },
    {
      title: "Living-Dining Partition",
      desc: "Tastefully designed partitions to elegantly separate living and dining areas while maintaining openness and style.",
      images: [
        "https://m.media-amazon.com/images/I/81gRugybFLL.jpg",
        "https://imagecdn.99acres.com//microsite/wp-content/blogs.dir/6161/files/2023/07/Wooden-Partition-3.jpg"
      ]
    },
    {
      title: "Prayer Unit",
      desc: "Beautiful, peaceful, and custom-designed prayer units for your spiritual corner.",
      images: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5MtmeDVaXYgXP9Bn9ccYbjxSWA9oeedu-lA&s",
        "https://faboolux.com/wp-content/uploads/2024/06/Premium-pooja-unit-with-CNC-cut-back-panel-700x560.jpg"
      ]
    },
    {
      title: "Shoe Rack",
      desc: "Modern shoe racks that blend seamlessly into your living space while offering ample storage.",
      images: [
        "https://woodentwist.com/cdn/shop/products/ShoesRackOpen1.5.jpg?v=1743262644",
        "https://images-na.ssl-images-amazon.com/images/I/51UtJBeMQML._SL500_._AC_SL500_.jpg"
      ]
    },
    {
      title: "Sofa",
      desc: "Premium-quality sofas designed for comfort and elegance, customizable to fit your living room's theme.",
      images: [
        "https://media.architecturaldigest.com/photos/64de634d02916e5d018e0c81/4:3/w_1200,h_900,c_limit/AD1022_BERKUS_BRENT_7.jpg",
        "https://images.woodenstreet.de/image/cache/data/fabric-sofa/adrick-3-seater-sofa/product/jade-ivory/103-810x702.jpg"
      ]
    }
  ];

  return (
    <>
      <Header />
      <div className="w-full">

        <section className="relative h-[60vh] w-full">
          <img
            src="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?q=80&w=1800"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-white text-4xl md:text-5xl font-extrabold uppercase tracking-wide">
              Customized Living Room
            </h1>
            <p className="text-white text-lg md:text-2xl mt-2">
              Your Modern Life Deserves
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-[#7D5A47] mb-4 uppercase">
            CUSTOM-MADE LIVING ROOM
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Discover beautifully crafted and customizable living room designs that elevate
            comfort and reflect your modern lifestyle. Our expert designers bring together
            functionality, luxury, and style to build a perfect living space for your home.
          </p>
        </section>

        {items.map((item, index) => (
          <section
            key={index}
            className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{item.desc}</p>

              <button className="px-6 py-2 bg-[#7D5A47] text-white rounded-lg shadow hover:bg-[#6c4e3d] transition">
                View More
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {item.images.map((img, i) => (
                <div
                  key={i}
                  className="relative h-48 overflow-hidden rounded-lg shadow-lg group"
                >
                  <img
                    src={img}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="py-16 text-center">
          <button className="px-10 py-4 bg-[#7D5A47] text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-[#6c4e3d] transition">
            Talk to Our Interior Design Expert
          </button>
        </section>
      </div>
      <Footer />
    </>
  );

};

export default LivingRoom;
