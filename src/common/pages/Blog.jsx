import React from "react";
import { FaSearch, FaRegCalendarAlt, FaUserEdit, FaTag } from 'react-icons/fa';
import { IoIosArrowForward } from 'react-icons/io';
import Footer from "../components/Footer";
import Header from "../components/Header";

const ACCENT_COLOR = '#7D5A47';
const BG_COLOR = 'bg-neutral-50';

const featuredPost = {
    title: "Top 10 Modern Modular Kitchen Design Trends for 2025",
    date: "October 15, 2025",
    author: "Design Team",
    excerpt: "The kitchen is the heart of the home, and modular designs continue to evolve. Discover the sleekest finishes, smartest storage solutions, and color palettes dominating interior design in the coming year. Get ready to transform your cooking space.",
    imageUrl: "https://www.beautifulhomes.asianpaints.com/content/dam/asianpaintsbeautifulhomes/gallery/modular-kitchen/modular-straight-kitchen-with-neutral-brown-cabinets-and-black-accents/modern-kitchen-with-sleek-design.jpg.transform/bh-gallery-listing/image.webp", // Placeholder image
    link: "#"
};

const recentPosts = [
    {
        title: "How to Choose the Perfect Wallpaper for Your Living Room",
        date: "November 1, 2025",
        imageUrl: "https://dlifeinteriors.com/wp-content/uploads/2025/09/yellow-bedroom.jpg",
        link: "#",
        category: "Design Tips",
    },
    {
        title: "Maximize Space: Smart Interior Solutions for 2BHK Apartments",
        date: "October 28, 2025",
        imageUrl: "https://dlifeinteriors.com/wp-content/uploads/2025/04/ECR-01.jpg",
        link: "#",
        category: "Apartment Hacks",
    },
    {
        title: "Understanding Interior Design Packages: What's Included?",
        date: "October 20, 2025",
        imageUrl: "https://dlifeinteriors.com/wp-content/uploads/2025/05/T-8-scaled.jpg",
        link: "#",
        category: "Packages",
    },
    {
        title: "The Ultimate Guide to Bedroom Wardrobe Designs",
        date: "October 5, 2025",
        imageUrl: "https://dlifeinteriors.com/wp-content/uploads/2025/02/Contemporary-bedroom-design-with-black-theme.jpeg",
        link: "#",
        category: "Furniture",
    },
];

const SmallPostCard = ({ title, date, imageUrl, link, category }) => (
    <div className="group bg-white rounded-lg shadow-sm hover:shadow-md transition duration-300">
        <a href={link} className="block">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                />
            </div>
            <div className="p-5">
                <span className="text-xs font-semibold uppercase mb-2  flex items-center" style={{ color: ACCENT_COLOR }}>
                    <FaTag className="mr-1" /> {category}
                </span>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-black transition duration-300 line-clamp-2">
                    {title}
                </h3>
                <p className="text-sm text-gray-500 mt-2 flex items-center">
                    <FaRegCalendarAlt className="mr-1" /> {date}
                </p>
            </div>
        </a>
    </div>
);


const Blog = () => {
    return (
        <>
            <Header />
            <div className={`min-h-screen font-sans text-gray-800 ${BG_COLOR}`}>

                <div className="bg-white border-b border-gray-100 " style={{
                    backgroundImage: "url('https://www.marthastewart.com/thmb/JSJwSMsolMumuoCAHHIjICbzYgs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/BradRamseyInteriors_credit_CarolineSharpnack-dee35c1fab554898af7c549697c2f592.jpg')",
                    backgroundPosition: 'center 60%'
                }}>
                    <div className="max-w-9xl  px-4 sm:px-6 lg:px-8 py-20 text-center bg-black/50">
                        <h1 className="text-5xl font-extrabold text-white mb-3 tracking-wide">
                            Enluxe Interior Blog
                        </h1>
                        <p className="text-xl text-white">
                            Inspiration, Design Tips, and Expert Advice for Your Dream Home.
                        </p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        <div className="lg:col-span-2">
                            <h2 className="text-3xl font-bold text-gray-800 mb-8 pb-2 border-b-2" style={{ borderBottomColor: ACCENT_COLOR }}>
                                Featured Article
                            </h2>
                            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                                <a href={featuredPost.link} className="block group">
                                    <img
                                        src={featuredPost.imageUrl}
                                        alt={featuredPost.title}
                                        className="w-full h-96 object-cover transition-opacity duration-300 group-hover:opacity-90"
                                        loading="lazy"
                                    />
                                </a>
                                <div className="p-8">
                                    <h3 className="text-4xl font-extrabold text-gray-900 mb-3 transition" style={{ color: ACCENT_COLOR }}>
                                        <a href={featuredPost.link}>{featuredPost.title}</a>
                                    </h3>
                                    <div className="text-sm text-gray-500 mb-4 space-x-4 flex">
                                        <span className="flex items-center"><FaRegCalendarAlt className="mr-1" /> {featuredPost.date}</span>
                                        <span>|</span>
                                        <span className="flex items-center"><FaUserEdit className="mr-1" /> {featuredPost.author}</span>
                                    </div>
                                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                                        {featuredPost.excerpt}
                                    </p>
                                    <a
                                        href={featuredPost.link}
                                        className="inline-block px-6 py-2 border-2 text-white font-semibold rounded-full hover:opacity-80 transition-colors"
                                        style={{ borderColor: ACCENT_COLOR, backgroundColor: ACCENT_COLOR }}
                                    >
                                        Read More
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-1 space-y-10">
                            <div className="p-6 bg-white rounded-lg shadow-md">
                                <h3 className="text-xl font-bold text-gray-800 mb-4">Search Blog</h3>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search for designs or tips..."
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
                                    />
                                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                </div>
                            </div>

                            <div className="p-6 bg-white rounded-lg shadow-md">
                                <h3 className="text-xl font-bold text-gray-800 mb-4">Categories</h3>
                                <ul className="space-y-2">
                                    {['Modular Kitchens', 'Bedroom Designs', 'Living Room Ideas', 'Interior Packages', 'Home Renovation'].map((cat, idx) => (
                                        <li key={idx}>
                                            <a href="#" className="text-gray-700 hover:text-black transition flex justify-between items-center border-b border-gray-100 pb-1">
                                                <span className="flex items-center" style={{ color: ACCENT_COLOR }}><IoIosArrowForward className="mr-1" /> {cat}</span>
                                                <span className="text-xs font-semibold text-gray-500">({(idx + 1) * 3})</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-6 rounded-lg shadow-lg text-white text-center" style={{ backgroundColor: ACCENT_COLOR }}>
                                <h3 className="text-2xl font-bold mb-3">Start Your Project</h3>
                                <p className="mb-4 text-sm">Get a free design consultation from our experts.</p>
                                <a href="#" className="inline-block px-6 py-2 bg-white text-base font-bold rounded-full hover:bg-gray-100 transition" style={{ color: ACCENT_COLOR }}>
                                    Contact Us
                                </a>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <h2 className="text-3xl font-bold text-gray-800 mb-12 pb-2 border-b-2" style={{ borderBottomColor: ACCENT_COLOR }}>
                        More Recent Posts
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {recentPosts.map((post, idx) => (
                            <SmallPostCard key={idx} {...post} />
                        ))}
                    </div>

                    <div className="text-center mt-16">
                        <button
                            className="px-8 py-3 text-white font-semibold rounded-full transition-colors shadow-lg hover:opacity-90"
                            style={{ backgroundColor: ACCENT_COLOR }}
                        >
                            Load More Articles
                        </button>
                    </div>
                </div>

            </div>
            <Footer />
        </>
    );
};

export default Blog;