import React, { useState, useEffect } from 'react';

const slides = [
    {
        id: 1,
        image: 'https://slepune.com/wp-content/uploads/2024/10/image-6.png',
        title: 'ELEGANT MODULAR KITCHENS',
        subtitle: 'Crafting dreams with 40-day delivery.',
        link: '/kitchen-products'
    },
    {
        id: 2,
        image: 'https://www.milindpai.com/wp-content/uploads/2023/03/maxresdefault.jpg',
        title: 'LUXURY BEDROOM INTERIORS',
        subtitle: 'Personalized designs for your perfect space.',
        link: '/bedroom-products'
    },
    {
        id: 3,
        image: 'https://www.luxxu.net/blog/wp-content/uploads/2024/06/Sem-nome-1280-x-720-px-17-850x410.png',
        title: 'STYLISH LIVING & DINING',
        subtitle: 'Where comfort meets contemporary design.',
        link: '/living-products'
    },
];

const HeroCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === slides.length - 1 ? 0 : prevIndex + 1
        );
    };

    useEffect(() => {
        const intervalId = setInterval(nextSlide, 5000);

        return () => clearInterval(intervalId);
    }, [currentIndex]);

    return (
        <div className="relative w-full overflow-hidden h-[500px] md:h-[600px]">
            <div
                className="flex transition-transform ease-out duration-700 h-full"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {slides.map((slide) => (
                    <div key={slide.id} className="w-full shrink-0 relative h-full">
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-start p-8 md:p-20 text-white">
                            <h1 className="text-4xl md:text-6xl font-extrabold mb-3 leading-tight tracking-wider">
                                {slide.title}
                            </h1>
                            <p className="text-xl md:text-2xl font-medium mb-8">
                                {slide.subtitle}
                            </p>
                            <a
                                href={slide.link}
                                className="px-10 py-3 bg-[#7D5A47] text-white rounded-lg font-semibold hover:bg-black transition text-lg shadow-xl"
                            >
                                EXPLORE NOW
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentIndex ? 'bg-[#7D5A47] scale-125' : 'bg-white/50 hover:bg-white'
                            }`}
                    ></button>
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;