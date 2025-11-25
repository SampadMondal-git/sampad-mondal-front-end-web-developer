import myImage from "../assets/profile.png";
import myResume from "../assets/Sampad Mondal Resume.pdf";
import { useState } from "react";

function Hero() {
    const [isNavOpen, setIsNavOpen] = useState(false);

    const toggleNav = () => {
        setIsNavOpen(!isNavOpen);
    };

    const closeNav = () => {
        setIsNavOpen(false);
    };

    return (
        <div className="w-full">
            {/* HEADER */}
            <header className="text-black bg-white border-b border-gray-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center py-4">
                    <div className="text-xl sm:text-2xl font-bold">
                        <p>&lt;Sampad /&gt;</p>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex gap-6 lg:gap-8 text-sm lg:text-base items-center">
                        <a href="#About" className="hover:text-gray-600 transition">About Me</a>
                        <a href="#Skills" className="hover:text-gray-600 transition">Skills</a>
                        <a href="#Portfolio" className="hover:text-gray-600 transition">Portfolio</a>
                        <a href="#Contact" className="hover:text-gray-600 transition">Contact</a>
                        <button className="bg-black text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-800 transition duration-300 ease-in-out text-sm" onClick={() => window.open(myResume, "_blank")}>
                            Download CV
                        </button>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={toggleNav}
                        className="md:hidden flex flex-col gap-1.5 w-6 h-6 items-center justify-center"
                        aria-label="Toggle navigation"
                        aria-expanded={isNavOpen}
                    >
                        <span className={`w-6 h-0.5 bg-black transition-all duration-300 transform ${isNavOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isNavOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`w-6 h-0.5 bg-black transition-all duration-300 transform ${isNavOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>

                {/* Mobile Navigation Menu */}
                <nav className={`md:hidden bg-white border-t border-gray-300 px-4 space-y-3 overflow-hidden transition-all duration-300 ease-in-out ${isNavOpen ? "max-h-[300px] opacity-100 py-4" : "max-h-0 opacity-0 py-0"}`}>
                    <a href="#About" onClick={closeNav} className="block py-2 px-3 hover:bg-gray-100 rounded transition">About Me</a>
                    <a href="#Skills" onClick={closeNav} className="block py-2 px-3 hover:bg-gray-100 rounded transition">Skills</a>
                    <a href="#Portfolio" onClick={closeNav} className="block py-2 px-3 hover:bg-gray-100 rounded transition">Portfolio</a>
                    <a href="#Contact" onClick={closeNav} className="block py-2 px-3 hover:bg-gray-100 rounded transition">Contact</a>

                    <button
                        className="w-full bg-black text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-800 transition duration-300 ease-in-out text-sm"
                        onClick={() => {
                            window.open(myResume, "_blank");
                            closeNav();
                        }}>
                        Download CV
                    </button>
                </nav>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* BODY */}
                <div className="flex flex-col lg:flex-row justify-between py-12 sm:py-16 md:py-20 gap-8 sm:gap-10 lg:gap-12">

                    {/* INTRO SECTION */}
                    <div className="flex flex-col lg:w-3/5 gap-6 sm:gap-8 lg:gap-10">
                        <h1 className="text-3xl sm:text-4xl lg:text-4xl font-bold">Hi, I'm Sampad &#128075;</h1>

                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                            I'm an aspiring full-stack developer currently mastering the MERN
                            Stack (MongoDB, Express.js, React, and Node.js). I've successfully
                            completed the frontend phase, focusing on crafting fast, accessible,
                            and visually appealing user interfaces. Now, I'm intensely focused
                            on learning backend development and database design to build robust,
                            scalable applications from end-to-end. I'm passionate about coding
                            and thrive on turning creative ideas into functional digital
                            experiences.
                        </p>

                        <div className="info flex flex-col gap-4">
                            <div className="flex items-center text-gray-800 text-sm sm:text-base">
                                <i className="fa-solid fa-location-dot"></i>
                                <span className="ml-2">Kolkata, India</span>
                            </div>

                            {/* SOCIAL ICONS */}
                            <div className="flex gap-2 sm:gap-3">
                                <a href="https://github.com/SampadMondal-git" aria-label="GitHub">
                                    <i className="fa-brands fa-github p-2 sm:p-2.5 shadow-lg border border-gray-700 hover:bg-[#f9fafb] hover:border-gray-300 rounded-full transition-all duration-300 ease-in-out text-sm sm:text-base"></i>
                                </a>
                                <a href="https://www.instagram.com/11.11_s4m/" aria-label="Instagram">
                                    <i className="fa-brands fa-instagram p-2 sm:p-2.5 shadow-lg border border-gray-700 hover:bg-[#f9fafb] hover:border-gray-300 rounded-full transition-all duration-300 ease-in-out text-sm sm:text-base"></i>
                                </a>
                                <a href="https://x.com/AspirantCoder" aria-label="Twitter">
                                    <i className="fa-brands fa-twitter p-2 sm:p-2.5 shadow-lg border border-gray-700 hover:bg-[#f9fafb] hover:border-gray-300 rounded-full transition-all duration-300 ease-in-out text-sm sm:text-base"></i>
                                </a>
                                <a href="https://www.youtube.com/@AspirantCoder" aria-label="YouTube">
                                    <i className="fa-brands fa-youtube p-2 sm:p-2.5 shadow-lg border border-gray-700 hover:bg-[#f9fafb] hover:border-gray-300 rounded-full transition-all duration-300 ease-in-out text-sm sm:text-base"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* IMAGE SECTION (Tailwind-only styles) */}
                    <div className="relative w-full lg:w-fit flex justify-center lg:justify-end">
                        <div className="relative">
                            {/* gradient glow */}
                            <div aria-hidden className="absolute -inset-1 rounded-xl blur-xl bg-gradient-to-br from-blue-200/60 to-green-200/40"></div>

                            {/* image frame that matches page bg */}
                            <div className="relative z-10 rounded-xl overflow-hidden bg-[#f9fafb] shadow-lg ring-1 ring-white/50">
                                <img src={myImage} alt="Sampad" className="w-48 h-60 sm:w-56 sm:h-72 lg:w-60 lg:h-80 object-cover block" />

                                {/* overlay badge */}
                                <div className="absolute left-2 sm:left-3 bottom-2 sm:bottom-3 bg-white/90 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-md shadow-sm">
                                    <div className="text-xs sm:text-sm font-semibold text-slate-900">Sampad Mondal</div>
                                    <div className="text-xs text-slate-600">Front‑End Developer</div>
                                </div>
                            </div>

                            {/* decorative accent (subtle) */}
                            <svg className="absolute -right-4 sm:-right-6 -top-4 sm:-top-6 opacity-20" width="100" height="100" viewBox="0 0 100 100" aria-hidden>
                                <defs>
                                    <linearGradient id="g1" x1="0" x2="1">
                                        <stop offset="0%" stopColor="#60A5FA" />
                                        <stop offset="100%" stopColor="#f9fafb" />
                                    </linearGradient>
                                </defs>
                                <circle cx="60" cy="20" r="28" fill="url(#g1)" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Hero;