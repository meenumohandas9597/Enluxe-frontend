import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";


const galleryImages = [
   
    "https://cdn.apartmenttherapy.info/image/upload/v1755875581/at/style/2025-08/modern-interior-design/modern-living-room-clean-lines.jpg", 
    "https://houseandhome.com/wp-content/uploads/2025/03/Crop_Forward-Interiors-x-High-Park16329_HH_JF25_100.jpg", 
    "https://cdn.mos.cms.futurecdn.net/v2/t:0,l:200,cw:1200,ch:900,q:80,w:1200/JK2mnCGChYBs59oe6jnfJf.jpg", 
    "https://thethekedaar.in/thethekedaar_images/connaught_place/best-interior-designer-in-connaught-place.jpg", 
    
    
    "https://vcinteriors.in/wp-content/uploads/2022/07/VC-Interiors-Modern-Bedroom-Interior-Design.jpg", 
    "https://assets-news.housing.com/news/wp-content/uploads/2022/12/25034430/image11-21.png",
    "https://img.freepik.com/premium-photo/modern-bedroom-interior-design_605022-127923.jpg",
    "https://content.jdmagicbox.com/v2/comp/service_catalogue/residence-interior-design-079pxx79.xx79.171213124023.p4p4-n67rssd.jpg", 
];

const teaserCards = [
    {
        title: "VIDEO GALLERY",
        description: "If you are looking for clearly laid out answers and realistic inspirations to your questions over interior design, the design process, and how much our clients love our works, take the time to understand why we are the best for your dream home.",
        imageUrl: "https://dlifeinteriors.com/wp-content/uploads/2023/06/Video-Gallery.jpg", 
        link: "#",
        hasVideoIcon: true,
    },
    {
        title: "INTERIOR GALLERY",
        description: "We have worked on a wide range of residential projects including apartments, luxury villas, family homes, and holiday homes. Having worked on residential projects for over 20 years we know what adds value and what you are looking for.",
        imageUrl: "https://dlifeinteriors.com/wp-content/uploads/2022/11/Interior-Gallery-thumbnail.jpg", 
        link: "#",
        hasVideoIcon: false,
    },
    {
        title: "PROJECT-WISE GALLERY",
        description: "We have designed interiors for modern family homes to luxury residential projects across South India. From initial consultation to a completely finished home, we provide our clients with the best possible interior designs and ideas that are comfortable, affordable, and livable.",
        imageUrl: "https://dlifeinteriors.com/wp-content/uploads/2022/11/Completed-Projects-thumbnail.jpg", 
        link: "#",
        hasVideoIcon: false,
    },
];

    const TeaserCard = ({ title, description, imageUrl, link, hasVideoIcon }) => (
    <div className="group relative bg-white shadow-xl rounded-lg overflow-hidden border border-[#7D5A47]">
        <div className="relative overflow-hidden h-72">
            <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {hasVideoIcon && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                   
                    <div className="p-4 bg-white/70 rounded-full cursor-pointer hover:bg-white/90 transition-colors">
                        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M6 3l12 9-12 9V3z" /></svg>
                    </div>
                </div>
            )}
        </div>
        <div className="p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">{title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-4">{description}</p>
            <div className="text-center">
                <a href={link} className="inline-block px-4 py-2 bg-[#7D5A47] text-white rounded-lg hover:bg-white hover:text-[#7D5A47] border border-[#7D5A47] mt-2">
                    View
                </a>
            </div>
        </div>
    </div>
);


function HomeGallery () {
    return (
        <>
            <Header />
            <div className="min-h-screen bg-gray-50">



                <div
                    className="relative h-96 bg-cover bg-center flex items-center"
                    style={{
                        backgroundImage: "url('https://res.cloudinary.com/dw4e01qx8/f_auto,q_auto/images/c0kbttkjbzi4t45fufle')",
                        backgroundPosition: 'center 50%'
                    }}
                >
                    <div className="absolute inset-0 bg-black/20"></div>

                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left z-10">
                        <div className="max-w-md">
                            <h1 className="text-white text-3xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
                                Your Home, Our Designs
                            </h1>
                            <p className="text-white text-xl md:text-2xl font-semibold mt-2 drop-shadow-lg">
                                Expertly Crafted Interiors by Professionals
                            </p>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-8 text-center">
                        ACTUAL PROJECT PHOTOGRAPHS
                    </h2>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {teaserCards.map((card, idx) => (
                            <TeaserCard key={idx} {...card} />
                        ))}
                    </div>
                </div>

                <hr className="max-w-7xl mx-auto border-gray-200" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
                        Interior Gallery
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {galleryImages.map((img, idx) => (
                            <div
                                key={idx}
                                className="group relative overflow-hidden bg-white shadow-lg border border-gray-100 cursor-pointer"
                            >
                                <img
                                    src={img}
                                    alt={`Gallery ${idx + 1}`}
                                    className="w-full h-auto object-cover aspect-square md:aspect-video transition-transform duration-500 group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                                    <span className="text-white text-xs font-semibold uppercase">View Design</span>
                                </div>
                            </div>
                        ))}
                    </div>

                   
                    <div className="flex justify-end mt-12 ">
                        <button className="px-6 py-3 border border-[#7D5A47] text-[#7D5A47] font-semibold rounded-full hover:bg-[#7D5A47] hover:text-white transition-colors">
                            Load More
                        </button>
                    </div>
                </div>


            </div>
            <Footer />
        </>
    );
};

export default HomeGallery;