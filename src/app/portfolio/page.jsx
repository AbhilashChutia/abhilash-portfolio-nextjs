"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const items = [
    {
        id: 1,
        color: "from-black to-black",
        title: "Med-GPT: Medical Text Summarization",
        desc: "Designed and implemented automated text summarization, supporting both extractive and abstractive methods. ",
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
    const ref = useRef();

    // 1. Get the raw scroll progress and set exactly when it should start and end
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    // 2. Pass it through a spring to smooth out the stepped mouse wheel movements
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    // 3. Use the smoothed progress for the horizontal transform
    const x = useTransform(smoothProgress, [0, 1], ["0%", "-80%"]);

    return (
        <motion.div
            className="h-full"
            initial={{ y: "-200vh" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1 }}
        >
            {/* "My Works" section moved OUTSIDE the tracked ref so animation doesn't start early */}
            <div className="w-screen h-[calc(100vh-6rem)] flex items-center justify-center text-8xl text-center">
                My Works
            </div>

            {/* The tracked container (h-[300vh] for faster scrolling) */}
            <div className="h-[300vh] relative" ref={ref}>
                <div className="sticky top-0 flex h-screen gap-4 items-center overflow-hidden">
                    {/* Apply the smoothed 'x' value here */}
                    <motion.div
                        style={{ x }}
                        className="flex will-change-transform"
                    >
                        <div className="h-screen w-screen flex items-center justify-center bg-purple-200" />

                        {items.map((item, index) => (
                            <div
                                key={item.id}
                                className="h-screen w-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-purple-200"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 200,
                                        damping: 15,
                                    }}
                                    className={`relative flex-shrink-0 w-[90%] sm:w-4/5 xl:w-8/10 h-[90%] sm:h-[85%] rounded-2xl shadow-xl bg-gradient-to-br ${item.color} overflow-hidden group border border-white/10`}
                                >
                                    {/* Image */}
                                    <div className="relative w-full h-1/2 overflow-hidden bg-black">
                                        <Image
                                            src={item.img}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 640px) 90vw, (max-width: 1280px) 80vw, 80vw"
                                            priority={index === 0}
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/70 group-hover:via-black/30 transition-all duration-500" />
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 xl:p-12 h-1/2 text-white overflow-hidden bg-gradient-to-b from-transparent to-black/20">
                                        <div className="space-y-3 sm:space-y-4 flex-1 overflow-y-auto">
                                            <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight sm:leading-snug tracking-tight text-white">
                                                {item.title}
                                            </h1>
                                            <p className="text-lg sm:lg md:lg lg:text-lg leading-relaxed text-gray-200 max-w-2xl">
                                                {item.desc}
                                            </p>

                                            {/* Tech stack badges */}
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {item.tech.map((tech, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-3 py-1.5 text-md font-medium bg-white/10 rounded-lg border border-white/20 text-white/90 hover:bg-white/20 transition-colors duration-200"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Button */}
                                        <div className="mt-4 sm:mt-6 flex gap-3">
                                            <Link
                                                href={item.link}
                                                className="flex-shrink-0"
                                            >
                                                <button className="group px-6 py-3 sm:px-7 sm:py-3 md:px-8 md:py-4 text-sm sm:text-base font-semibold rounded-lg shadow-lg bg-white text-black hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2">
                                                    <span className="text-sm">
                                                        Source Code
                                                    </span>
                                                    <span className="transition-transform group-hover:translate-x-1 text-sm">
                                                        →
                                                    </span>
                                                </button>
                                            </Link>
                                            <button className="group px-4 py-3 sm:px-5 sm:py-3 md:px-6 md:py-4 text-sm sm:text-base font-medium rounded-lg border border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 flex items-center gap-2">
                                                <span className="text-sm">
                                                    Details
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            <div className="w-screen h-screen flex flex-col gap-16 items-center justify-center text-center bg-gradient-to-b from-purple-200 to-blue-50">
                <h1 className="text-8xl">Do you have a project?</h1>
                <div className="relative">
                    <motion.svg
                        animate={{ rotate: 360 }}
                        transition={{
                            duration: 8,
                            ease: "linear",
                            repeat: Infinity,
                        }}
                        viewBox="0 0 300 300"
                        className="w-64 h-64 md:w-[500px] md:h-[500px] "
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
                        className="w-16 h-16 md:w-28 md:h-28 absolute top-0 left-0 right-0 bottom-0 m-auto bg-black text-white rounded-full flex items-center justify-center"
                    >
                        Hire Me
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default PortfolioPage;
