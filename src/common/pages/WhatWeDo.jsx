import React, { useState } from 'react';
import { FaPaintBrush, FaTools, FaHome, FaPalette, FaCube, FaClock } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';

function WhatWeDo() {
    const [services, setServices] = useState(true);

    const FeatureCard = ({ icon, title, text }) => (
        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition duration-300 border border-gray-100 flex flex-col items-center text-center">
            <div className="mb-4 p-3 rounded-full text-white" style={{ backgroundColor: '#7D5A47' }}>
                {icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
            <p className="text-gray-600 text-sm">{text}</p>
        </div>
    );

    return (
        <>
            <Header />
            <div className="min-h-screen font-sans text-gray-800 bg-neutral-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="flex justify-center mb-12">
                        <button
                            onClick={() => setServices(true)}
                            className={`px-8 py-3 text-lg font-bold transition-all duration-300 rounded-l-full border ${services
                                    ? 'text-white shadow-md'
                                    : 'text-gray-700 hover:bg-white hover:shadow-sm'
                                }`}
                            style={{
                                backgroundColor: services ? '#7D5A47' : 'white',
                                borderColor: '#7D5A47'
                            }}
                        >
                            Customized Interiors
                        </button>
                        <button
                            onClick={() => setServices(false)}
                            className={`px-8 py-3 text-lg font-bold transition-all duration-300 rounded-r-full border ${!services
                                    ? 'text-white shadow-md'
                                    : 'text-gray-700 hover:bg-white hover:shadow-sm'
                                }`}
                            style={{
                                backgroundColor: !services ? '#7D5A47' : 'white',
                                borderColor: '#7D5A47'
                            }}
                        >
                            Design & Build
                        </button>
                    </div>

                    <div className="bg-white p-10 md:p-16 rounded-xl shadow-lg border border-gray-100">

                        {services ? (
                            <>
                                <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-6 tracking-wide" style={{ color: '#7D5A47' }}>
                                    Customized Interiors
                                </h1>
                                <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-12">
                                    We specialize in **bespoke interior designs**, transforming your space into a reflection of your unique style and needs. Every detail is custom-crafted to ensure perfection.
                                </p>

                                <div className="mb-12 rounded-lg overflow-hidden shadow-xl">
                                    <img
                                        src='https://cdn-dliin.nitrocdn.com/iFaxlHcVqyWZWghwsjNiQOatlfNsVALG/assets/images/source/rev-b13ef66/dlifeinteriors.com/wp-content/uploads/2023/06/custom-made-banner.jpg'
                                        alt="Customized Interiors"
                                        className="w-full h-80 object-cover"
                                        loading="lazy"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                    <FeatureCard
                                        icon={<FaPalette className="w-6 h-6" />}
                                        title="Personalized Design"
                                        text="100% tailor-made designs matching your lifestyle and budget."
                                    />
                                    <FeatureCard
                                        icon={<FaCube className="w-6 h-6" />}
                                        title="Bespoke Furnishings"
                                        text="Custom furniture and modular units built in our own factory."
                                    />
                                    <FeatureCard
                                        icon={<FaTools className="w-6 h-6" />}
                                        title="Material Selection"
                                        text="Guidance on selecting the finest materials and finishes."
                                    />
                                    <FeatureCard
                                        icon={<FaPaintBrush className="w-6 h-6" />}
                                        title="Expert Installation"
                                        text="Flawless fitting and finishing by skilled professionals."
                                    />
                                </div>
                            </>
                        ) : (
                            <>
                                <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-6 tracking-wide" style={{ color: '#7D5A47' }}>
                                    Design & Build Solutions
                                </h1>
                                <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-12">
                                    From concept to completion, we manage the entire project. Our **Design & Build** service integrates design, planning, and execution for a seamless, stress-free experience.
                                </p>

                                <div className="mb-12 rounded-lg overflow-hidden shadow-xl">
                                    <img
                                        src='https://cdn-dliin.nitrocdn.com/iFaxlHcVqyWZWghwsjNiQOatlfNsVALG/assets/images/source/rev-b13ef66/dlifeinteriors.com/wp-content/uploads/2023/06/design-banner.jpg'
                                        alt="Design & Build Solutions"
                                        className="w-full h-80 object-cover"
                                        loading="lazy"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                    <FeatureCard
                                        icon={<FaHome className="w-6 h-6" />}
                                        title="Single Point of Contact"
                                        text="Simplified project management under one team for accountability."
                                    />
                                    <FeatureCard
                                        icon={<FaClock className="w-6 h-6" />}
                                        title="Timely Handover"
                                        text="Integrated planning ensures strict adherence to project timelines."
                                    />
                                    <FeatureCard
                                        icon={<FaTools className="w-6 h-6" />}
                                        title="Complete Project Scope"
                                        text="Covers civil, electrical, plumbing, painting, and interior work."
                                    />
                                    <FeatureCard
                                        icon={<FaPalette className="w-6 h-6" />}
                                        title="Value Engineering"
                                        text="Optimizing costs without compromising design quality or finish."
                                    />
                                </div>
                            </>
                        )}

                        <div className="text-center mt-16 pt-8 border-t border-gray-100">
                            <a
                                href="#"
                                className="inline-block px-10 py-3 text-lg font-bold text-white rounded-full shadow-lg hover:opacity-90 transition-colors"
                                style={{ backgroundColor: '#7D5A47' }}
                            >
                                Request a Free Consultation
                            </a>
                        </div>

                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default WhatWeDo;