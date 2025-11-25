import myImage from "../assets/about.png";
function About() {
    return (
        <section id="About" className="w-full bg-[#f9fafb] py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
            <h1 className="font-bold text-2xl sm:text-3xl lg:text-3xl text-center mb-8 sm:mb-12 lg:mb-16">&lt;About /&gt;</h1>
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
                {/* LEFT — Image with layered frame */}
                <div className="w-full flex justify-center lg:justify-start">
                    <div className="relative w-56 sm:w-64 md:w-72 lg:w-80 xl:w-96">

                        {/* background block */}
                        <div className="absolute top-2 left-0 sm:top-6 sm:-left-6 md:top-8 md:-left-8 lg:top-10 lg:-left-10 w-full h-full bg-white rounded-lg shadow-lg z-0">
                        </div>

                        {/* main image */}
                        <img src={myImage} alt="image"
                            className="relative z-10 w-full h-auto border-6 border-[#f9fafb] rounded-xl object-cover"
                        />
                    </div>
                </div>

                {/* RIGHT — Text content */}
                <div>
                    {/* <span className="text-sm text-gray-500 px-4 py-1 border rounded-full">
                        &lt;About /&gt;
                    </span> */}

                    <h2 className="text-xl sm:text-3xl lg:text-2xl font-semibold mt-4 sm:mt-6 lg:mt-6">
                        Curious about me? Here you have it:
                    </h2>

                    <div className="space-y-3 sm:space-y-4 mt-4 sm:mt-6 lg:mt-6 text-gray-700 leading-relaxed text-sm sm:text-base">
                        <p>
                            I’m a developer focused on the <b>MERN stack</b> and <b>Next.js</b>, with a strong frontend base and an active push into backend development. I build fast, responsive interfaces with React and Next.js, and I’m expanding my backend skills with <b>Node.js</b>, <b>Express</b>, and <b>MongoDB</b> to manage APIs, server logic, and data flow effectively.
                        </p>

                        <p>
                            I prioritize clean architecture, performance, and practical problem-solving. I’m currently building full-stack projects to deepen my understanding of application structure and real-world development patterns.
                        </p>

                        <h1><b>Core Strength:</b></h1>
                        <ul className="flex flex-col gap-4 list-disc pl-6">
                            <li>Continuous learning and adaptability</li>
                            <li>Breaking down complex problems into simple, functional solutions</li>
                            <li>Writing efficient, reliable, performance-focused code</li>
                        </ul>
                        <div className="px-4 py-2 bg-white border border-gray-500 rounded-xl shadow-md">
                            <h1><b>Status: </b>Actively learning, building projects, and open to opportunities to apply my growing MERN/Next.js skills.</h1>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default About;
