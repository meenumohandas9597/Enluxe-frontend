import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroCarousel from "../components/HeroCarousel";
import {
    FaComments,
    FaDraftingCompass,
    FaCogs,
    FaTruck,
    FaKey,
    FaArrowRight
} from "react-icons/fa";



function HomePage() {
    return (
        <>
            <Header />
            <div className="bg-gray-50">

                <HeroCarousel />

                <section className="bg-white py-14">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 text-center">

                        <div className="flex flex-col items-center">
                            <div className="w-40 h-40 rounded-full border-2 border-[#7D5A47]/40 flex flex-col justify-center">
                                <h3 className="text-lg font-semibold text-[#7D5A47]">SINCE</h3>
                                <p className="text-gray-700 mt-1">2004</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-40 h-40 rounded-full border-2 border-[#7D5A47]/40 flex flex-col justify-center">
                                <h3 className="text-lg font-semibold text-[#7D5A47]">PREMIUM</h3>
                                <p className="text-gray-700 mt-1">Materials</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-40 h-40 rounded-full border-2 border-[#7D5A47]/40 flex flex-col justify-center">
                                <h3 className="text-lg font-semibold text-[#7D5A47]">10 YEARS</h3>
                                <p className="text-gray-700 mt-1">Warranty</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-40 h-40 rounded-full border-2 border-[#7D5A47]/40 flex flex-col justify-center">
                                <h3 className="text-lg font-semibold text-[#7D5A47]">COMPLETION</h3>
                                <p className="text-gray-700 mt-1">40 Days</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-40 h-40 rounded-full bg-[#7D5A47] text-white flex flex-col justify-center">
                                <h3 className="text-lg font-semibold">PROJECTS</h3>
                                <p className="mt-1">300+/Month</p>
                            </div>
                        </div>

                    </div>
                </section>




                <section className="bg-white py-16">
                    <div className="max-w-7xl mx-auto px-6">
                        <h2 className="text-3xl font-bold text-[#7D5A47] mb-10 text-center tracking-wide">
                            PACKAGE OFFERS
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8">

                            <div className="rounded-lg shadow-lg overflow-hidden group">
                                <div className="relative h-64">
                                    <img
                                        src="https://dlifeinteriors.com/wp-content/uploads/2023/06/PackageOff1.jpg"
                                        className="object-cover w-full h-full "
                                    />
                                    <div className="absolute inset-0 bg-black/40"></div>
                                    <h3 className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-2xl font-bold text-center">
                                        EVERYTHING <br /> ESSENTIAL
                                    </h3>
                                </div>

                                <div className="p-6 text-center">
                                    <p className="text-gray-500 text-sm">OFFER</p>
                                    <p className="text-gray-400 line-through text-lg">₹8.85 Lac</p>
                                    <p className="text-red-600 text-2xl font-bold">₹6.37 Lac*</p>
                                    <p className="text-gray-700 mt-2">ESSENTIAL WOODWORK FOR A 2BHK</p>
                                </div>
                            </div>

                            <div className="rounded-lg shadow-lg overflow-hidden group">
                                <div className="relative h-64">
                                    <img
                                        src="https://dlifeinteriors.com/wp-content/uploads/2023/06/PackageOff2.jpg"
                                        className="object-cover w-full h-full "
                                    />
                                    <div className="absolute inset-0 bg-black/40"></div>
                                    <h3 className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-2xl font-bold text-center">
                                        ELEGANZA
                                    </h3>
                                </div>

                                <div className="p-6 text-center">
                                    <p className="text-gray-500 text-sm">OFFER</p>
                                    <p className="text-gray-400 line-through text-lg">₹15.84 Lac</p>
                                    <p className="text-red-600 text-2xl font-bold">₹11.41 Lac*</p>
                                    <p className="text-gray-700 mt-2">DETAILED WOODWORK FOR A 3BHK</p>
                                </div>
                            </div>

                            <div className="rounded-lg shadow-lg overflow-hidden group">
                                <div className="relative h-64">
                                    <img
                                        src="https://dlifeinteriors.com/wp-content/uploads/2023/06/PackageOff3.jpg"
                                        className="object-cover w-full h-full"
                                    />
                                    <div className="absolute inset-0 bg-black/40"></div>
                                    <h3 className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-2xl font-bold text-center">
                                        ELEGANZA <br /> PLUS
                                    </h3>
                                </div>

                                <div className="p-6 text-center">
                                    <p className="text-gray-500 text-sm">OFFER</p>
                                    <p className="text-gray-400 line-through text-lg">₹24.03 Lac</p>
                                    <p className="text-red-600 text-2xl font-bold">₹16.82 Lac*</p>
                                    <p className="text-gray-700 mt-2">WOODWORK & BEAUTIFICATIONS FOR A 3BHK</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>



                <section className="max-w-7xl mx-auto px-6 py-16 bg-white">
                    <h2 className="text-3xl font-bold text-[#7D5A47] mb-10 text-center tracking-wide">
                        WHAT WE DO
                    </h2>

                    <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[650px] md:h-[600px] lg:h-[700px]">

                        <Link to="/products/kitchen" className="relative col-span-3 row-span-1 overflow-hidden rounded-lg shadow-xl group">
                            <img
                                src="https://cdn-dliin.nitrocdn.com/iFaxlHcVqyWZWghwsjNiQOatlfNsVALG/assets/images/source/rev-b13ef66/dlifeinteriors.com/wp-content/uploads/2023/06/Kitchen2x.jpg"
                                alt="Kitchen"
                                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20">
                                <h3 className="absolute bottom-8 left-8 text-white text-6xl font-extrabold tracking-wider uppercase">KITCHEN</h3>
                            </div>
                        </Link>

                        <Link to="/products/dining-room" className="relative col-span-1 row-span-2 overflow-hidden rounded-lg shadow-xl group">
                            <img
                                src="https://cdn-dliin.nitrocdn.com/iFaxlHcVqyWZWghwsjNiQOatlfNsVALG/assets/images/source/rev-b13ef66/dlifeinteriors.com/wp-content/uploads/2023/06/dining2x.jpg"
                                alt="Dining Room"
                                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20">
                                <h3 className="absolute bottom-8 right-6 text-white text-6xl font-extrabold tracking-wider uppercase text-right rotate-90 origin-bottom-right translate-x-1/2 translate-y-full md:rotate-0 md:translate-x-0 md:translate-y-0 md:bottom-8 md:right-8">
                                    DINING
                                </h3>
                            </div>
                        </Link>

                        <Link to="/products/bedroom" className="relative col-span-1 row-span-1 overflow-hidden rounded-lg shadow-xl group">
                            <img
                                src="https://cdn-dliin.nitrocdn.com/iFaxlHcVqyWZWghwsjNiQOatlfNsVALG/assets/images/source/rev-b13ef66/dlifeinteriors.com/wp-content/uploads/2023/06/bedroom2x.jpg"
                                alt="Bedroom"
                                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20">
                                <h3 className="absolute bottom-6 left-6 text-white text-3xl font-extrabold tracking-wider uppercase">BEDROOM</h3>
                            </div>
                        </Link>

                        <Link to="/products/living-room" className="relative col-span-2 row-span-1 overflow-hidden rounded-lg shadow-xl group">
                            <img
                                src="https://cdn-dliin.nitrocdn.com/iFaxlHcVqyWZWghwsjNiQOatlfNsVALG/assets/images/source/rev-b13ef66/dlifeinteriors.com/wp-content/uploads/2023/06/living2x.jpg"
                                alt="Living Room"
                                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20">
                                <h3 className="absolute bottom-6 left-6 text-white text-3xl font-extrabold tracking-wider uppercase">LIVING</h3>
                            </div>
                        </Link>

                    </div>

                    <div className="text-center mt-10">
                        <Link
                            to="/contact"
                            className="px-8 py-3 bg-[#7D5A47] text-white rounded-lg font-medium hover:bg-black transition text-lg shadow-md"
                        >
                            Talk to Our Design Consultant
                        </Link>
                    </div>


                </section>

                <section className="max-w-7xl mx-auto px-6 py-16 bg-gray-50">
                    <h2 className="text-3xl font-bold text-[#7D5A47] mb-12 text-center tracking-wide">
                        PROJECT COMPLETION IN 40 WORKING DAYS
                    </h2>

                    <div className="flex justify-between items-start flex-wrap md:flex-nowrap">

                        <div className="flex flex-col items-center text-center w-full md:w-1/5 mb-8 md:mb-0">
                            <div className="p-4 rounded-full bg-white border-4 border-[#7D5A47] mb-4">
                                <FaComments className="w-10 h-10 text-[#7D5A47]" />
                            </div>
                            <p className="font-semibold text-gray-700">
                                Talk to Our Interior Designer & Get an Estimate
                            </p>
                        </div>

                        <div className="hidden md:flex items-center justify-center w-[10%] h-10 mt-6 text-gray-400">
                            <FaArrowRight />
                        </div>

                        <div className="flex flex-col items-center text-center w-full md:w-1/5 mb-8 md:mb-0">
                            <div className="p-4 rounded-full bg-white border-4 border-[#7D5A47] mb-4">
                                <FaDraftingCompass className="w-10 h-10 text-[#7D5A47]" />
                            </div>
                            <p className="font-semibold text-gray-700">
                                Detailed Drawing and Approval
                            </p>
                        </div>

                        <div className="hidden md:flex items-center justify-center w-[10%] h-10 mt-6 text-gray-400">
                            <FaArrowRight />
                        </div>

                        <div className="flex flex-col items-center text-center w-full md:w-1/5 mb-8 md:mb-0">
                            <div className="p-4 rounded-full bg-white border-4 border-[#7D5A47] mb-4">
                                <FaCogs className="w-10 h-10 text-[#7D5A47]" />
                            </div>
                            <p className="font-semibold text-gray-700">
                                Production at Own Factories
                            </p>
                        </div>

                        <div className="hidden md:flex items-center justify-center w-[10%] h-10 mt-6 text-gray-400">
                            <FaArrowRight />
                        </div>

                        <div className="flex flex-col items-center text-center w-full md:w-1/5 mb-8 md:mb-0">
                            <div className="p-4 rounded-full bg-white border-4 border-[#7D5A47] mb-4">
                                <FaTruck className="w-10 h-10 text-[#7D5A47]" />
                            </div>
                            <p className="font-semibold text-gray-700">
                                Material Delivery & Execution
                            </p>
                        </div>

                        <div className="hidden md:flex items-center justify-center w-[10%] h-10 mt-6 text-gray-400">
                            <FaArrowRight />
                        </div>

                        <div className="flex flex-col items-center text-center w-full md:w-1/5 mb-8 md:mb-0">
                            <div className="p-4 rounded-full bg-white border-4 border-[#7D5A47] mb-4">
                                <FaKey className="w-10 h-10 text-[#7D5A47]" />
                            </div>
                            <p className="font-semibold text-gray-700">
                                On Time Project Hand Over
                            </p>
                        </div>
                    </div>

                    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">
                                CONTEMPORARY HOME INTERIOR DESIGNERS AND CONTRACTORS IN INDIA
                            </h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                D'LIFE is the largest home interior designers in India with experience centres...
                            </p>
                        </div>

                        <div className="h-full rounded-lg overflow-hidden shadow-xl">
                            <img
                                src="https://dlifeinteriors.com/wp-content/uploads/2023/06/FlxSection1.jpg"
                                className="w-full h-full object-cover"
                                alt="Interior Design"
                            />
                        </div>
                    </div>
                </section>

                <section className="max-w-7xl mx-auto px-6 py-16 bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                        <div className="relative h-[400px] overflow-hidden rounded-lg shadow-xl">
                            <img
                                src="https://www.infra.ratepersqft.com/wp-content/uploads/2025/01/types-of-construction-workers%E2%80%8B.webp"
                                alt="Team of 1400+ Employees"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-end p-6 bg-black/40">
                                <h3 className="text-white text-4xl font-extrabold uppercase">
                                    TEAM OF 1400+ EMPLOYEES
                                </h3>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold text-gray-800 mb-4">
                                CUSTOM-MADE HOME INTERIORS
                            </h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Since 2004, we have been transforming the essence of home interiors across **Navi Mumbai, Hyderabad, Bangalore, Mysore, Kerala, Pune, Mumbai, Chennai, Nagercoil, Coimbatore, Madurai and Mangalore.** Our expertise goes beyond aesthetics to include thoughtful designs that reflect style and functionality. Our dedicated team of interior designers understands the need for space and functionality, and offers customers exactly what they need. We provide complete furnishing for beautiful home interiors including modular kitchen furnishing, living and dining, and bedroom interiors to help bring your dream to life. If you would like to find out more about the interior solutions we offer then just contact us, and our designers will be in touch.
                            </p>
                            <div className="flex space-x-4">
                                <Link
                                    to="/consultation"
                                    className="px-8 py-3 bg-[#7D5A47] text-white rounded-lg font-medium hover:bg-black transition text-lg shadow-md"
                                >
                                    Book a Free Consultation
                                </Link>
                                <Link
                                    to="/estimate"
                                    className="px-8 py-3 border-2 border-[#7D5A47] text-[#7D5A47] rounded-lg font-medium hover:bg-[#7D5A47] hover:text-white transition text-lg shadow-md"
                                >
                                    Free Estimate
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-10 p-6 border-t border-gray-200">
                        <h3 className="text-4xl font-extrabold text-[#7D5A47]">12000+ SATISFIED CUSTOMERS</h3>
                    </div>
                </section>


                <section className="max-w-7xl mx-auto px-6 py-16 bg-white">
                    <h2 className="text-4xl font-extrabold text-[#7D5A47] mb-12 text-center">
                        12000+ SATISFIED CUSTOMERS
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
                        {[
                            {
                                name: "Prannoy HS",
                                text: "Structured, organized and pleasant to deal with..."
                            },
                            {
                                name: "Mr. Suresh Chandran",
                                text: "Working with D'LIFE was such a wonderful..."
                            },
                            {
                                name: "Mr. Johnson Daniel",
                                text: "Dear D'LIFE team, we are well pleased."
                            },
                            {
                                name: "Mr. Surendra N M & Family",
                                text: "We are extremely satisfied with the service..."
                            },
                            {
                                name: "Mr. Kiran Nair & Family",
                                text: "Proper communication was maintained by D'LIFE team..."
                            },
                            {
                                name: "Ms. Honey Rose",
                                text: "Finding a passionate professional to craft my dreams..."
                            }
                        ].map((item, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <img
                                    src={`https://picsum.photos/id/${100 + index}/112/112`}
                                    alt={item.name}
                                    className="w-28 h-28 rounded-full object-cover shadow-md border-4 border-gray-100 mb-4"
                                />

                                <p className="font-semibold text-gray-800">{item.name}</p>

                                <p className="text-xs text-gray-500 mt-1 italic w-3/4">
                                    {item.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>


                <section className="max-w-7xl mx-auto px-6 py-16 bg-gray-100">
                    <div className="relative w-full h-[450px] overflow-hidden rounded-lg shadow-xl">

                        <div className="relative w-full h-[450px] rounded-lg overflow-hidden shadow-xl">
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/embed/ko_OMynE3Bo?autoplay=1&mute=1&loop=1&playlist=ko_OMynE3Bo"
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                            ></iframe>
                        </div>


                        <div className="absolute inset-0 flex items-end p-8 bg-black/40">
                            <h3 className="text-white text-4xl font-extrabold uppercase">
                                TEAM OF 1400+ EMPLOYEES
                            </h3>
                        </div>

                    </div>
                </section>

                <section className="max-w-7xl mx-auto px-6 py-16 bg-white">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

                        <div className="lg:pr-8">
                            <h2 className="text-4xl font-extrabold text-gray-800 mb-4 tracking-tight uppercase">
                                LARGE MODULAR FURNITURE FACTORIES
                            </h2>

                            <p className="text-gray-600 mb-4 leading-relaxed">
                                At D'LIFE, we believe in the design and manufacture of high-quality furniture pieces...
                                We have a <strong>1,25,000 sq ft Own Factory Space</strong> in 5 acres of land which is
                                one of the largest modular furniture factories in India equipped with state-of-the-art
                                German machinery to meet today's furnishing trends. Our factory is well provisioned for
                                creating bespoke furniture solutions. We design, build, and create interiors that bring
                                joy to our clients for years to come and for that, we have ...
                            </p>

                            <a href="/about-us" className="text-gray-900 font-semibold hover:underline mb-6 block">
                                Read more
                            </a>

                            <a
                                href="/contact-factory"
                                className="inline-block px-8 py-3 rounded-lg font-semibold text-lg shadow-xl 
                           text-white bg-[#7D5A47] hover:bg-[#6d4e3d] transition"
                            >
                                Contact for Customized Home Interiors
                            </a>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative h-64 overflow-hidden rounded-lg shadow-lg">
                                <img
                                    src="https://thumbs.dreamstime.com/b/modern-modular-homes-under-construction-production-facility-emphasizing-design-efficiency-residential-living-inside-344142319.jpg"
                                    alt="Production Unit - 1"
                                    className="w-full h-full object-cover"
                                />
                                <span className="absolute bottom-2 left-2 text-white text-xs bg-black/50 p-1 rounded">
                                    Production Unit - 1
                                </span>
                            </div>

                            <div className="relative h-64 overflow-hidden rounded-lg shadow-lg">
                                <img
                                    src="https://lirp.cdn-website.com/b20b7c89/dms3rep/multi/opt/Weaver+CC+Blog+Picture+2-640w.png"
                                    alt="Production Unit - 2"
                                    className="w-full h-full object-cover"
                                />
                                <span className="absolute bottom-2 left-2 text-white text-xs bg-black/50 p-1 rounded">
                                    Production Unit - 2
                                </span>
                            </div>
                        </div>

                    </div>
                </section>


            </div>
            <Footer />
        </>
    );
};

export default HomePage;
