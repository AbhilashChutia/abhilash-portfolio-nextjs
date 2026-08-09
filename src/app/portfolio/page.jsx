"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const items = [
    {
        id: 1,
        color: "from-black to-black",
        title: "Med-GPT: Medical Text Summarization",
        desc: "Designed and implemented automated text summarization, supporting both extractive and abstractive methods.",
        img: "https://images.pexels.com/photos/18073372/pexels-photo-18073372/free-photo-of-young-man-sitting-in-a-car-on-a-night-street.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
        link: "https://github.com/AbhilashChutia/Major-Project",
        tech: ["React", "Python", "Transformers"],
    },
    {
        id: 2,
        color: "from-black to-black",
        title: "Sherlock : Malware Detecting Chatbot",
        desc: "Chatbot - Detects Malware. Provides help to users to remove malware from their system. Accepts Image and translated text from it.",
        img: "/project-malware.png",
        link: "https://github.com/AbhilashChutia/Sherlock-Malware-Detection-Bot",
        tech: ["Flask", "Gemini API", "Python"],
    },
    {
        id: 3,
        color: "from-black to-black",
        title: "Jobify: React Job Platform",
        desc: "Full Stack MERN App. With MongoDB database. Using Express Server. Multiple Auth - Admin, User.",
        img: "/project-jobify.png",
        link: "https://github.com/AbhilashChutia/Jobify-Mern-Project",
        tech: ["React", "MongoDB", "Javascript", "Node", "Express"],
    },
    {
        id: 4,
        color: "from-black to-black",
        title: "University Management System",
        desc: "University Website. Multiple Auth - Admin, Professors, Students. Admission Portal. Marksheet Distributor.",
        img: "/project-university.png",
        link: "https://github.com/AbhilashChutia/BCA/tree/main/B.C.A%206th%20Semester",
        tech: ["Html", "CSS", "Javascript", "PHP", "MySql"],
    },
];

const PortfolioPage = () => {
    const containerRef = useRef();
    const titleText = "My Works";

    return (
        <motion.div
            className="h-full"
            initial={{ y: "-200vh" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1 }}
        >
            {/* The single scrolling container */}
            <div
                ref={containerRef}
                className="h-full overflow-y-scroll"
                style={{
                    willChange: "scroll-position",
                    transform: "translateZ(0)", // Force GPU acceleration
                    backfaceVisibility: "hidden", // Prevent flickering
                }}
            >
                {/* Header Section with Wavy Text Animation */}
                <div className="w-full h-[calc(100vh-6rem)] flex items-center justify-center text-5xl sm:text-7xl lg:text-8xl font-bold text-center">
                    <div>
                        {titleText.split("").map((letter, index) => (
                            <motion.span
                                key={index}
                                initial={{ y: 0 }}
                                animate={{ y: [0, -20, 0] }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: index * 0.1, // Staggers the animation to create the wave
                                }}
                                className="inline-block" // Required for Y-axis transform to work on text
                            >
                                {/* Preserve space characters */}
                                {letter === " " ? "\u00A0" : letter}
                            </motion.span>
                        ))}
                    </div>
                </div>

                {/* Vertical Projects Showcase - Increased to max-w-screen-2xl for wider cards */}
                <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 flex flex-col gap-16 lg:gap-24 mb-20">
                    {items.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ scale: 1.01 }}
                            className={`w-full rounded-3xl shadow-2xl bg-gradient-to-br ${item.color} overflow-hidden border border-white/10 flex flex-col lg:flex-row min-h-[450px] lg:min-h-[550px]`}
                        >
                            {/* Image Section - 60% Width for 16:9 images */}
                            <div className="relative w-full lg:w-[60%] h-72 sm:h-96 lg:h-auto overflow-hidden bg-black flex-shrink-0">
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                    priority={index === 0}
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/40" />
                            </div>

                            {/* Content Section - 40% Width with increased padding on XL screens */}
                            <div className="w-full lg:w-[40%] flex flex-col justify-center p-8 sm:p-10 lg:p-12 xl:p-16 text-white bg-gradient-to-b from-transparent to-black/20">
                                <div className="space-y-6">
                                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                                        {item.title}
                                    </h1>
                                    <p className="text-lg sm:text-xl leading-relaxed text-gray-200">
                                        {item.desc}
                                    </p>

                                    {/* Tech Stack Badges */}
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {item.tech.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-4 py-2 text-sm sm:text-base font-medium bg-white/10 rounded-lg border border-white/20 text-white/90"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="mt-10 flex flex-wrap gap-4">
                                    <Link
                                        href={item.link}
                                        className="flex-shrink-0"
                                    >
                                        <button className="group px-6 py-3 text-sm sm:text-base font-semibold rounded-lg shadow-lg bg-white text-black hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2">
                                            <span>Source Code</span>
                                            <span className="transition-transform group-hover:translate-x-1">
                                                →
                                            </span>
                                        </button>
                                    </Link>
                                    <button className="px-5 py-3 text-sm sm:text-base font-medium rounded-lg border border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                                        Details
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Call to Action Section */}
                <div className="w-full h-screen flex flex-col gap-12 items-center justify-center text-center">
                    <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold px-4">
                        Do you have a project?
                    </h1>
                    <div className="relative mt-8">
                        <motion.svg
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 8,
                                ease: "linear",
                                repeat: Infinity,
                            }}
                            viewBox="0 0 300 300"
                            className="w-64 h-64 md:w-[450px] md:h-[450px]"
                        >
                            <defs>
                                <path
                                    id="circlePath"
                                    d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0 "
                                />
                            </defs>
                            <text fill="#000">
                                <textPath
                                    xlinkHref="#circlePath"
                                    className="text-xl"
                                >
                                    Web - Developer & Software Engineer
                                </textPath>
                            </text>
                        </motion.svg>
                        <Link
                            href="/contact"
                            className="w-20 h-20 md:w-28 md:h-28 absolute inset-0 m-auto bg-black text-white rounded-full flex items-center justify-center font-semibold hover:scale-110 transition-transform duration-300"
                        >
                            Hire Me
                        </Link>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default PortfolioPage;
