import React from "react";
import { motion } from "motion/react";

const Box = () => {
  return ( 
    <div className="min-h-screen flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0.5, x: -550 }}
      animate={{ opacity: 0.9, x: 550 }}
      transition={{
        repeat: Infinity,
        duration: 5,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
      className="bg-white shadow-2xl rounded w-64 h-96 flex justify-center items-center text-2xl font-bold text-black "
    >
      Hi there!
    </motion.div>
    </div>
  );
};

export default Box;
