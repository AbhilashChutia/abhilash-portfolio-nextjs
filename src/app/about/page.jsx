"use client";
import Brain from "@/components/brain";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const AboutPage = () => {
    // Updated skills to include your complete tech stack (NLP, LLMs, RAG, PHP, MySQL, Cybersecurity)
    // and removed Express/Flask to match your updated resume structure.
    const skills = [
        "C++",
        "C",
        "Java",
        "Python",
        "JavaScript",
        "TypeScript",
        "PHP",
        "HTML",
        "CSS",
        "React",
        "Next.js",
        "Node.js",
        "Django",
        "Tailwind CSS",
        "MySQL",
        "MongoDB",
        "SQL",
        "Artificial Intelligence",
        "NLP",
        "LLMs",
        "RAG Pipelines",
        "Cybersecurity",
        "Ethical Hacking",
        "Git",
        "GitHub",
        "Docker",
        "Linux",
    ];

    const containerRef = useRef();

    // 1. Get raw scroll progress
    const { scrollYProgress } = useScroll({ container: containerRef });

    // 2. Pass it through a spring to smooth out the stepped mouse wheel movements and reduce rendering jank
    const smoothScrollYProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    const skillRef = useRef();
    const isSkillRefInView = useInView(skillRef, { margin: "-100px" });

    const experienceRef = useRef();
    const isExperienceRefInView = useInView(experienceRef, {
        margin: "-100px",
    });

    return (
        <motion.div
            className="h-full"
            initial={{ y: "-200vh" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1 }}
        >
            {/* Container */}
            <div
                ref={containerRef}
                className="h-full overflow-y-scroll lg:flex"
                style={{
                    willChange: "scroll-position",
                    transform: "translateZ(0)", // Force GPU acceleration
                    backfaceVisibility: "hidden", // Prevent flickering
                }}
            >
                {/* Text */}
                <div className="p-4 sm:p-8 md:p-12 lg:p-20 xl:p-48 flex flex-col gap-24 md:gap-32 lg:gap-48 xl:gap-64 lg:w-2/3 lg:pr-0 xl:w-1/2">
                    {/* Bio */}
                    <div className="flex flex-col gap-12 justify-center">
                        <h1 className="font-bold text-2xl">BIOGRAPHY</h1>
                        <p className="text-lg">
                            I’m Abhilash Chutia, a tech enthusiast with a
                            lifelong passion for computers. I completed my BCA
                            from J.B. College and earned my MCA from Tezpur
                            University, building a strong foundation in
                            programming, web development, cybersecurity and
                            machine learning. My journey is driven by curiosity,
                            problem-solving, and the pursuit of crafting
                            meaningful digital experiences.
                        </p>

                        <div className="self-end">
                            <svg
                                className="w-48 h-auto max-w-full"
                                viewBox="0 0 300 183"
                                preserveAspectRatio="xMidYMid meet"
                            >
                                <metadata>Abhilash Chutia</metadata>
                                <g
                                    transform="translate(0.000000,183.000000) scale(0.100000,-0.100000)"
                                    fill="#000000"
                                    stroke="none"
                                >
                                    <path d="M1249 1438 c-7 -12 -46 -59 -88 -103 -42 -44 -107 -118 -145 -163 -38 -45 -72 -82 -76 -82 -3 0 -11 15 -18 33 -19 53 -88 138 -139 172 -38 24 -58 30 -101 30 -45 0 -57 -4 -74 -25 -18 -22 -20 -36 -16 -110 5 -98 38 -188 109 -296 l42 -64 -44 -48 c-24 -27 -88 -98 -143 -160 -133 -150 -248 -252 -286 -252 -22 0 -60 48 -53 67 6 16 5 16 -10 4 -29 -24 8 -68 65 -77 30 -5 41 1 113 64 79 67 178 173 299 318 l60 71 50 -55 c28 -31 50 -61 49 -66 -1 -6 -9 -53 -18 -104 -15 -85 -15 -96 0 -141 9 -27 33 -67 54 -90 31 -34 44 -41 75 -41 20 0 53 9 74 19 44 23 153 134 207 211 76 108 145 202 145 198 0 -5 -72 -185 -119 -297 -22 -52 -26 -69 -14 -60 15 13 15 12 4 -9 -7 -14 -8 -22 -1 -22 5 0 10 4 10 10 0 12 60 80 71 80 4 0 16 -16 25 -35 19 -41 42 -44 74 -10 23 24 23 24 37 5 20 -28 38 -25 64 12 13 17 25 26 27 20 6 -18 58 -43 76 -36 8 3 38 41 67 85 28 43 53 79 55 79 3 0 2 -17 -2 -38 -4 -29 0 -45 18 -72 13 -19 31 -36 40 -38 8 -2 33 13 53 33 21 19 39 34 39 33 20 -54 57 -60 102 -17 30 29 34 30 34 13 0 -20 17 -44 32 -44 4 0 15 14 24 31 15 31 16 31 30 10 17 -24 55 -27 119 -10 58 15 68 19 63 25 -5 4 -77 -9 -121 -22 -11 -4 -28 5 -47 26 l-30 32 -21 -37 c-24 -41 -43 -35 -30 10 5 18 14 29 24 29 21 -2 31 25 11 33 -10 4 -32 -13 -66 -51 -41 -46 -56 -56 -77 -54 -32 4 -39 32 -15 59 15 17 15 19 1 19 -9 0 -20 -6 -24 -13 -4 -8 -28 -31 -52 -52 l-43 -39 -25 29 c-23 26 -25 35 -20 86 3 36 14 73 30 99 l25 42 398 4 c363 4 526 13 542 28 13 13 -9 17 -44 7 -22 -6 -229 -13 -462 -17 l-423 -7 44 74 c120 202 138 240 135 277 -3 35 -5 37 -36 35 -76 -3 -150 -128 -182 -309 l-13 -71 -88 -7 c-59 -4 -103 -3 -129 5 -41 13 -62 7 -43 -12 6 -6 57 -9 132 -7 l122 3 -7 -39 c-8 -49 -131 -236 -155 -236 -9 0 -28 11 -42 24 l-27 25 -24 -31 c-27 -35 -56 -33 -56 4 0 20 -3 19 -38 -15 -42 -41 -50 -39 -71 16 -13 35 -22 34 -66 -4 -19 -17 -35 -29 -35 -27 0 3 19 47 41 99 23 52 58 142 78 200 28 79 51 123 90 175 29 38 74 105 100 149 26 44 64 107 84 139 53 86 48 126 -13 104 -69 -25 -124 -119 -195 -334 -47 -142 -55 -155 -199 -353 -80 -111 -183 -220 -223 -237 -59 -26 -97 -18 -136 25 -48 53 -63 109 -48 182 6 30 11 67 11 81 0 53 8 59 47 32 25 -17 50 -24 83 -24 47 0 48 -1 54 -36 4 -19 4 -66 0 -105 -4 -46 -3 -69 4 -69 12 0 16 16 36 145 l14 91 84 84 c116 118 209 245 278 382 61 122 64 142 28 175 -40 36 -161 10 -245 -54 l-36 -27 8 24 c4 14 20 63 35 110 28 87 32 110 9 68z m-35 -97 c-32 -110 -46 -135 -117 -214 -40 -45 -83 -95 -95 -111 l-22 -29 -15 36 c-8 20 -15 40 -15 44 0 4 28 40 63 79 34 39 95 110 136 157 41 48 76 87 77 87 2 0 -4 -22 -12 -49z m-455 -50 c59 -30 110 -95 162 -207 l49 -102 -45 -79 c-24 -44 -50 -100 -57 -126 -7 -26 -15 -47 -18 -47 -21 0 -127 147 -179 247 -40 80 -63 166 -62 238 0 54 4 73 18 82 25 19 88 16 132 -6z m714 5 c9 -7 17 -20 17 -29 0 -32 -109 -228 -180 -323 -70 -93 -196 -234 -209 -234 -8 0 23 253 39 330 29 132 48 173 92 205 24 17 59 38 78 47 42 20 138 23 163 4z m204 -50 c-3 -8 -25 -45 -48 -83 -23 -37 -57 -93 -75 -123 -63 -106 -76 -125 -100 -155 -22 -27 -20 -17 20 96 60 171 104 250 151 270 33 13 58 11 52 -5z m-541 -161 c-13 -50 -32 -157 -41 -240 -13 -107 -22 -153 -33 -159 -11 -6 -12 -10 -2 -16 10 -6 10 -19 2 -56 -9 -47 -10 -48 -12 -14 -1 19 -4 44 -5 55 -2 11 -6 63 -10 115 -3 52 -15 121 -26 153 l-20 58 48 56 c26 30 64 75 82 99 19 24 36 42 37 41 2 -1 -8 -43 -20 -92z m870 -40 c-4 -19 -25 -64 -46 -99 -22 -36 -40 -68 -40 -72 0 -17 -97 -164 -108 -164 -8 0 -11 7 -8 18 3 9 14 58 26 107 26 113 74 204 121 227 52 27 62 24 55 -17z m-991 -259 c9 -96 9 -119 -2 -123 -21 -8 -85 7 -120 28 l-32 20 18 52 c10 29 35 86 56 127 l37 74 16 -29 c9 -17 20 -82 27 -149z" />
                                    <path d="M903 1037 c-44 -50 -146 -188 -141 -192 3 -3 42 42 88 100 45 58 80 108 78 110 -3 3 -14 -5 -25 -18z" />
                                </g>
                            </svg>
                        </div>

                        <motion.svg
                            initial={{ opacity: 0.2, y: 0 }}
                            animate={{ opacity: 1, y: "10px" }}
                            transition={{
                                repeat: Infinity,
                                duration: 3,
                                ease: "easeInOut",
                            }}
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            width={50}
                            height={50}
                        >
                            <path
                                d="M5 15C5 16.8565 5.73754 18.6371 7.05029 19.9498C8.36305 21.2626 10.1435 21.9999 12 21.9999C13.8565 21.9999 15.637 21.2626 16.9498 19.9498C18.2625 18.6371 19 16.8565 19 15V9C19 7.14348 18.2625 5.36305 16.9498 4.05029C15.637 2.73754 13.8565 2 12 2C10.1435 2 8.36305 2.73754 7.05029 4.05029C5.73754 5.36305 5 7.14348 5 9V15Z"
                                stroke="#000000"
                                strokeWidth="1"
                            ></path>
                            <path
                                d="M12 6V14"
                                stroke="#000000"
                                strokeWidth="1"
                            ></path>
                            <path
                                d="M15 11L12 14L9 11"
                                stroke="#000000"
                                strokeWidth="1"
                            ></path>
                        </motion.svg>
                    </div>

                    {/* Skills */}
                    <div
                        className="flex flex-col gap-12 justify-center"
                        ref={skillRef}
                    >
                        <motion.h1
                            initial={{ x: "-300px" }}
                            animate={isSkillRefInView ? { x: 0 } : {}}
                            transition={{ delay: 0.2 }}
                            className="font-bold text-2xl"
                        >
                            SKILLS
                        </motion.h1>
                        <motion.div
                            initial={{ x: "-300px" }}
                            animate={isSkillRefInView ? { x: 0 } : {}}
                            className="flex gap-4 flex-wrap"
                        >
                            {skills.map((skill, index) => (
                                <div
                                    key={index}
                                    className="rounded p-2 text-sm cursor-pointer bg-black text-white hover:bg-white hover:text-black"
                                >
                                    {skill}
                                </div>
                            ))}
                        </motion.div>

                        <motion.svg
                            initial={{ opacity: 0.2, y: 0 }}
                            animate={{ opacity: 1, y: "10px" }}
                            transition={{
                                repeat: Infinity,
                                duration: 3,
                                ease: "easeInOut",
                            }}
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            width={50}
                            height={50}
                        >
                            <path
                                d="M5 15C5 16.8565 5.73754 18.6371 7.05029 19.9498C8.36305 21.2626 10.1435 21.9999 12 21.9999C13.8565 21.9999 15.637 21.2626 16.9498 19.9498C18.2625 18.6371 19 16.8565 19 15V9C19 7.14348 18.2625 5.36305 16.9498 4.05029C15.637 2.73754 13.8565 2 12 2C10.1435 2 8.36305 2.73754 7.05029 4.05029C5.73754 5.36305 5 7.14348 5 9V15Z"
                                stroke="#000000"
                                strokeWidth="1"
                            ></path>
                            <path
                                d="M12 6V14"
                                stroke="#000000"
                                strokeWidth="1"
                            ></path>
                            <path
                                d="M15 11L12 14L9 11"
                                stroke="#000000"
                                strokeWidth="1"
                            ></path>
                        </motion.svg>
                    </div>

                    {/* Experience */}
                    <div
                        className="flex flex-col gap-12 justify-center pb-48"
                        ref={experienceRef}
                    >
                        <motion.h1
                            initial={{ x: "-300px" }}
                            animate={isExperienceRefInView ? { x: 0 } : {}}
                            transition={{ delay: 0.2 }}
                            className="font-bold text-2xl"
                        >
                            EXPERIENCE
                        </motion.h1>
                        <motion.div
                            initial={{ x: "-300px" }}
                            animate={isExperienceRefInView ? { x: 0 } : {}}
                            className=""
                        >
                            <div className="flex justify-between h-56">
                                {/* Left */}
                                <div className="w-1/3">
                                    <div className="bg-white p-3 font-semibold rounded-b-lg rounded-s-lg">
                                        Master of Computer Applications
                                    </div>
                                    <div className="p-3 text-sm italic">
                                        Tezpur University, Assam
                                    </div>
                                    <div className="p-3 text-sm italic">
                                        CGPA: 8.23 / 10
                                    </div>
                                    <div className="p-3 text-red-400 text-sm font-semibold">
                                        2023-2025
                                    </div>
                                </div>

                                {/* Center */}
                                <div className="w-1/6">
                                    <div className="w-1 h-full bg-gray-600 rounded relative">
                                        <div className="absolute w-5 h-5 rounded-full ring-4 ring-red-400 bg-white -left-2"></div>
                                    </div>
                                </div>

                                {/* Right */}
                                <div className="w-1/3"></div>
                            </div>

                            <div className="flex justify-between h-48">
                                {/* Left */}
                                <div className="w-1/3"></div>

                                {/* Center */}
                                <div className="w-1/6">
                                    <div className="w-1 h-full bg-gray-600 rounded relative">
                                        <div className="absolute w-5 h-5 rounded-full ring-4 ring-red-400 bg-white -left-2"></div>
                                    </div>
                                </div>

                                {/* Right */}
                                <div className="w-1/3">
                                    <div className="bg-white p-3 font-semibold rounded-b-lg rounded-s-lg">
                                        CyberSecurity Intern
                                    </div>
                                    <div className="p-3 text-sm italic">
                                        Prodigy Infotech
                                    </div>
                                    <div className="p-3 text-red-400 text-sm font-semibold">
                                        2023-2023
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between h-56">
                                {/* Left */}
                                <div className="w-1/3">
                                    <div className="bg-white p-3 font-semibold rounded-b-lg rounded-s-lg">
                                        Bachelor of Computer Applications
                                    </div>
                                    <div className="p-3 text-sm italic">
                                        Jagannath Barooah University, Jorhat
                                    </div>
                                    <div className="p-3 text-sm italic">
                                        CGPA: 8.77 / 10
                                    </div>
                                    <div className="p-3 text-red-400 text-sm font-semibold">
                                        2023-2025
                                    </div>
                                </div>

                                {/* Center */}
                                <div className="w-1/6">
                                    <div className="w-1 h-full bg-gray-600 rounded relative">
                                        <div className="absolute w-5 h-5 rounded-full ring-4 ring-red-400 bg-white -left-2"></div>
                                    </div>
                                </div>

                                {/* Right */}
                                <div className="w-1/3"></div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Svg */}
                <div
                    className="hidden lg:block w-1/3 sticky top-0 xl:w-1/2"
                    style={{
                        willChange: "transform",
                        transform: "translateZ(0)",
                        backfaceVisibility: "hidden",
                    }}
                >
                    {/* Pass the smoothed spring value instead of raw scroll data */}
                    <Brain scrollYProgress={smoothScrollYProgress} />
                </div>
            </div>
        </motion.div>
    );
};

export default AboutPage;
