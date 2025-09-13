"use client";

import { motion } from "framer-motion";
import React from "react";

const TestPage = () => {
    const variants = {
        variants1: { x: 100, y: 200, opacity: 0.3 },

        variants2: {
            x: 100,
            y: -200,
            rotation: 90,
        },
    };

    return (
        <div className="h-full flex items-center justify-center ">
            <motion.div
                className="w-96 h-96 bg-red-400 rounded"
                initial={{ x: -100 }}
                variants={variants}
                animate="variants2"
                transition={{ delay: 1, duration: 2 }}
            ></motion.div>
        </div>
    );
};

export default TestPage;
