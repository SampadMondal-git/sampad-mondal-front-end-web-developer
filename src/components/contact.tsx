import { useState } from "react";

function Contact() {
    const copyToClipboard = async (text: string): Promise<boolean> => {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                return true;
            } else {
                // Fallback for older browsers and mobile devices
                const textArea = document.createElement("textarea");
                textArea.value = text;
                textArea.style.position = "fixed";
                textArea.style.left = "-999999px";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                const success = document.execCommand("copy");
                document.body.removeChild(textArea);
                return success;
            }
        } catch (err) {
            console.error("Failed to copy: ", err);
            return false;
        }
    }

    const [mail, setMail] = useState<string>("fa-regular fa-copy");
    const [phone, setPhone] = useState<string>("fa-regular fa-copy");

    async function clipboardCopyMail() {
        const success = await copyToClipboard("sampadm310@outlook.com");
        if (success) {
            setMail("fa-solid fa-check");
            setTimeout(() => setMail("fa-regular fa-copy"), 1000);
        }
    }

    async function clipboardCopyPhone() {
        const success = await copyToClipboard("+91 93305 38407");
        if (success) {
            setPhone("fa-solid fa-check");
            setTimeout(() => setPhone("fa-regular fa-copy"), 1000);
        }
    }

    return (
        <section id="Contact" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-8 sm:gap-10 lg:gap-12">
            {/* Header Section */}
            <div className="flex flex-col items-center gap-4 max-w-2xl text-center">
                <div className="flex items-center gap-3 mb-2">
                    <h1 className="font-bold text-2xl sm:text-3xl lg:text-3xl">
                        &lt;Get in touch /&gt;
                    </h1>
                </div>
                <p className="text-sm sm:text-base text-gray-700">
                    what's next? Feel free to reach out to me if you're looking for a developer, have a query, or simply want to connect.
                </p>
            </div>

            {/* Contact Information */}
            <div className="w-full max-w-md space-y-4 sm:space-y-6">
                <div className="contact-item group p-4 sm:p-6 border border-gray-200 rounded-full hover:border-gray-300 transition-all duration-300">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                            <div className="w-10 h-10 bg-gray-50 rounded-full flex-shrink-0 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                                <i className="fa-regular fa-envelope text-gray-600 text-sm sm:text-base"></i>
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs sm:text-sm font-medium text-gray-500">Email</p>
                                <a href="mailto:sampadm310@outlook.com"
                                    className="text-xs sm:text-sm text-gray-900 hover:text-gray-700 transition-colors font-normal truncate"
                                >
                                    sampadm310@outlook.com
                                </a>
                            </div>
                        </div>
                        <button
                            onClick={clipboardCopyMail}
                            className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-[#f9fafb] rounded-full cursor-pointer hover:bg-gray-100 transition-colors"
                            aria-label="Copy email to clipboard"
                        >
                            <i className={`${mail} text-gray-500 hover:text-gray-700 transition-colors text-sm`}></i>
                        </button>
                    </div>
                </div>

                <div className="contact-item group p-4 sm:p-6 border border-gray-200 rounded-full hover:border-gray-300 transition-all duration-300">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                            <div className="w-10 h-10 bg-gray-50 rounded-full flex-shrink-0 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                                <i className="fa-solid fa-phone text-gray-600 text-sm sm:text-base"></i>
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs sm:text-sm font-medium text-gray-500">Phone</p>
                                <a
                                    href="tel:+919330538407"
                                    className="text-xs sm:text-sm text-gray-900 hover:text-gray-700 transition-colors font-normal truncate"
                                >
                                    +91 93305 38407
                                </a>
                            </div>
                        </div>
                        <button
                            onClick={clipboardCopyPhone}
                            className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-[#f9fafb] rounded-full cursor-pointer hover:bg-gray-100 transition-colors"
                            aria-label="Copy phone number to clipboard"
                        >
                            <i className={`${phone} text-gray-500 hover:text-gray-700 transition-colors text-sm`}></i>
                        </button>
                    </div>
                </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-col items-center gap-6">
                <div className="text-center">
                    <p className="text-sm sm:text-base text-gray-700 text-center mb-4">
                        You may also find me on these platforms!
                    </p>
                    <div className="flex justify-center gap-2 sm:gap-3 flex-wrap">
                        <a
                            href="https://github.com/SampadMondal-git"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#f9fafb] hover:border-gray-300 hover:shadow-sm transition-all duration-300"
                            aria-label="GitHub"
                        >
                            <i className="fa-brands fa-github text-gray-600 hover:text-gray-800 transition-colors text-sm sm:text-base"></i>
                        </a>
                        <a
                            href="https://x.com/AspirantCoder"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#f9fafb] hover:border-gray-300 hover:shadow-sm transition-all duration-300"
                            aria-label="Twitter"
                        >
                            <i className="fa-brands fa-twitter text-gray-600 hover:text-gray-800 transition-colors text-sm sm:text-base"></i>
                        </a>
                        <a
                            href="https://www.instagram.com/11.11_s4m/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#f9fafb] hover:border-gray-300 hover:shadow-sm transition-all duration-300"
                            aria-label="Instagram"
                        >
                            <i className="fa-brands fa-instagram text-gray-600 hover:text-gray-800 transition-colors text-sm sm:text-base"></i>
                        </a>
                        <a
                            href="https://www.threads.com/@11.11_s4m/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#f9fafb] hover:border-gray-300 hover:shadow-sm transition-all duration-300"
                            aria-label="Threads"
                        >
                            <i className="fa-brands fa-threads text-gray-600 hover:text-gray-800 transition-colors text-sm sm:text-base"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact