"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

const Homepage = () => {
    return (
        <motion.div
            className="h-full"
            initial={{ y: "-200vh" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1 }}
        >
            <div className="h-full flex flex-col lg:flex-row px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 text-lg sm:text-xl overflow-hidden">
                {/* Image */}
                <div className="h-1/2 lg:h-full lg:w-1/2 relative min-h-0">
                    <Image
                        src="/hero.png"
                        alt=""
                        fill
                        className="object-contain"
                    />
                </div>

                {/* Text */}
                <div className="h-1/2 lg:h-full lg:w-1/2 flex flex-col gap-4 sm:gap-6 lg:gap-8 items-center justify-center px-2 sm:px-4 overflow-y-auto">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-center leading-tight">
                        Designing the Future, One Secure Line of Code at a Time.
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-center leading-relaxed max-w-2xl">
                        Welcome to my digital space - a hub where code meets
                        creativity and innovation meets security. I&apos;m a
                        Full-Stack Web Developer, Programmer, and Cybersecurity
                        Enthusiast and a Machine Learning Engineer , passionate
                        about crafting seamless applications, safeguarding
                        digital ecosystems, and pushing the boundaries of
                        technology. My portfolio reflects a journey of solving
                        problems with precision, designing with purpose, and
                        developing solutions that inspire trust and performance.
                    </p>

                    {/* Buttons */}
                    <div className="w-full flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
                        <button className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 rounded-lg ring-1 ring-black bg-black text-lime-400 hover:bg-gray-800 transition-colors duration-200 text-sm sm:text-base font-medium">
                            <Link href="/portfolio">View My Work</Link>
                        </button>
                        <button className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 rounded-lg ring-1 ring-black hover:bg-gray-100 transition-colors duration-200 text-sm sm:text-base font-medium">
                            <Link href="/contact">Contact Me</Link>
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Homepage;
