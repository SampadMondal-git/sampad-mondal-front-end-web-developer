import projectOne from '../assets/project-one.png';
import projectTwo from '../assets/project-two.png';
import projectThree from '../assets/project-three.png';
import projectFour from '../assets/project-four.png';

function Portfolio() {
    return (
        <section id="Portfolio" className="w-full bg-[#f9fafb] py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
            <h1 className="font-bold text-2xl sm:text-3xl lg:text-3xl text-center mb-8 sm:mb-12 lg:mb-16">&lt;Portfolio /&gt;</h1>
            <div className="portfolio-container max-w-6xl mx-auto flex flex-col gap-6 sm:gap-8 lg:gap-10">
                {/* Project 1 */}
                <div className="project-container flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10 shadow-lg p-4 sm:p-6 lg:p-8 rounded-3xl">
                    <div className="image-container bg-white w-full lg:w-1/2 p-4 sm:p-6 lg:p-10 rounded-3xl overflow-hidden shadow-lg">
                        <img src={projectOne} alt="First Project" className="rounded-2xl shadow-lg w-full h-auto object-cover" />
                    </div>
                    <div className="project-details w-full lg:w-1/2 flex flex-col gap-2 justify-center">
                        <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mt-4">Budge Budge College</h2>
                        <p className="text-sm sm:text-base text-gray-700 mt-2">
                            Official Budge-Budge College website built with <b>React.js</b>. A <b>modern, responsive</b> web app offering academic info, admissions, faculty profiles, and campus facilities. Features interactive UI and digital tools for administration and student services.
                        </p>
                        <div className="used-lang flex flex-wrap gap-2 mt-4">
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">HTML5</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">CSS3</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">JavaScript</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">React.js</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">Bootstrap</span>
                        </div>
                        <button className="flex mt-2"><a href="https://budge-budge-college-official.vercel.app/" target="_blank" className="text-blue-500 hover:text-blue-700 transition"><i className='fa fa-external-link'></i></a></button>
                    </div>
                </div>

                {/* Project 2 */}
                <div className="project-container flex flex-col-reverse lg:flex-row gap-6 sm:gap-8 lg:gap-10 shadow-lg p-4 sm:p-6 lg:p-8 rounded-3xl">
                    <div className="project-details w-full lg:w-1/2 flex flex-col gap-2 justify-center">
                        <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mt-4">Planora-2025</h2>
                        <p className="text-sm sm:text-base text-gray-700 mt-2">
                            Planora – A Smarter Way to Plan and Track Your Life Built for CodeCircuit Hackathon 2025, Planora is a sleek and intuitive web application that helps users organize, manage, and visualize their daily tasks, goals, and progress — all in one place.
                        </p>
                        <div className="used-lang flex flex-wrap gap-2 mt-4">
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">HTML5</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">CSS3</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">JavaScript</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">React.js</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">Tailwind CSS</span>
                        </div>
                        <button className="flex mt-2"><a href="https://planora-2025.vercel.app/" target="_blank" className="text-blue-500 hover:text-blue-700 transition"><i className='fa fa-external-link'></i></a></button>
                    </div>
                    <div className="image-container bg-white w-full lg:w-1/2 p-4 sm:p-6 lg:p-10 rounded-3xl overflow-hidden shadow-lg">
                        <img src={projectFour} alt="Fourth Project" className="rounded-2xl shadow-lg w-full h-auto object-cover" />
                    </div>
                </div>

                {/* Project 3 */}
                <div className="project-container flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10 shadow-lg p-4 sm:p-6 lg:p-8 rounded-3xl">
                    <div className="image-container bg-white w-full lg:w-1/2 p-4 sm:p-6 lg:p-10 rounded-3xl overflow-hidden shadow-lg">
                        <img src={projectThree} alt="Third Project" className="rounded-2xl shadow-lg w-full h-auto object-cover" />
                    </div>
                    <div className="project-details w-full lg:w-1/2 flex flex-col gap-2 justify-center">
                        <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mt-4">Poké Verse</h2>
                        <p className="text-sm sm:text-base text-gray-700 mt-2">
                            This project is a simple Pokémon web app using the PokéAPI. It lets users search by Pokémon name or ID to view details like their name, image, and abilities. Built with responsive design, it's user-friendly and perfect for fans or developers learning API integration.
                        </p>
                        <div className="used-lang flex flex-wrap gap-2 mt-4">
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">HTML5</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5py-1 rounded-full">CSS3</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">JavaScript</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">React.js</span>
                        </div>
                        <button className="flex mt-2"><a href="https://sampadmondal-git.github.io/poke-verse/" target="_blank" className="text-blue-500 hover:text-blue-700 transition"><i className='fa fa-external-link'></i></a></button>
                    </div>
                </div>

                {/* Project 4 */}
                <div className="project-container flex flex-col-reverse lg:flex-row gap-6 sm:gap-8 lg:gap-10 shadow-lg p-4 sm:p-6 lg:p-8 rounded-3xl">
                    <div className="project-details w-full lg:w-1/2 flex flex-col gap-2 justify-center">
                        <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mt-4">Quiz Game</h2>
                        <p className="text-sm sm:text-base text-gray-700 mt-2">
                            This project is a simple, interactive quiz application built using <b>HTML, CSS, and JavaScript</b>. It allows users to answer multiple-choice questions with a clean and responsive user interface.
                        </p>
                        <div className="used-lang flex flex-wrap gap-2 mt-4">
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">HTML5</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5 rounded-full">CSS3</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-2 sm:py-1.5py-1 rounded-full">JavaScript</span>
                        </div>
                        <button className="flex mt-2"><a href="https://sampadmondal-git.github.io/Quiz-Game/" target="_blank" className="text-blue-500 hover:text-blue-700 transition"><i className='fa fa-external-link'></i></a></button>
                    </div>
                    <div className="image-container bg-white w-full lg:w-1/2 p-4 sm:p-6 lg:p-10 rounded-3xl overflow-hidden shadow-lg">
                        <img src={projectTwo} alt="Second Project" className="rounded-2xl shadow-lg w-full h-auto object-cover" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Portfolio
