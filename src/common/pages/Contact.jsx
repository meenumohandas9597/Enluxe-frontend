import React, { useState } from "react";
import { AiOutlinePhone, AiOutlineMail, AiOutlineHome } from "react-icons/ai";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Contact  () {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
        alert("Thank you! We received your message.");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <>
            <Header />
            <div className="w-full">

                <div className="relative h-64 md:h-96 bg-cover bg-center" style={{ backgroundImage: "url('https://cdn.home-designing.com/wp-content/uploads/2022/03/modern-sofa.jpg')" }}>
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <h1 className="text-4xl md:text-6xl text-white font-bold">Contact Us</h1>
                    </div>
                </div>

                <section className="max-w-7xl mx-auto px-5 py-16 flex flex-col md:flex-row gap-10">

                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-bold text-[#7D5A47] mb-6">Get in Touch</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                required
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#7D5A47]"
                            />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                required
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#7D5A47]"
                            />
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="5"
                                placeholder="Your Message"
                                required
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#7D5A47]"
                            ></textarea>
                            <button
                                type="submit"
                                className="w-full py-3 bg-[#7D5A47] text-white font-semibold rounded-lg hover:bg-white hover:text-[#7D5A47] border border-[#7D5A47] transition"
                            >
                                Send Message
                            </button>
                        </form>

                        <div className="mt-10 space-y-4 text-gray-700">
                            <div className="flex items-center space-x-3">
                                <AiOutlineHome size={24} className="text-[#7D5A47]" />
                                <span>123 Interior Street, Kochi</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <AiOutlinePhone size={24} className="text-[#7D5A47]" />
                                <span>+91 1234 567 890</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <AiOutlineMail size={24} className="text-[#7D5A47]" />
                                <span>contact@enluxe.com</span>
                            </div>
                        </div>
                    </div>

                    <div className="md:w-1/2 h-80 md:h-auto">
                        <iframe
                            title="Enluxe Location"
                            src="https://www.google.com/maps/embed?pb=YOUR_GOOGLE_MAP_EMBED_LINK"
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            aria-hidden="false"
                            tabIndex="0"
                        ></iframe>
                    </div>

                </section>
            </div>
            <Footer />
        </>
    );
};

export default Contact;
