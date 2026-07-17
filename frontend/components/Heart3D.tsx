"use client";

import { motion } from "framer-motion";
import { HeartPulse } from "lucide-react";


export default function Heart3D() {

  return (

    <motion.div

      animate={{
        scale:[1,1.15,1],
      }}

      transition={{
        duration:1,
        repeat:Infinity,
        ease:"easeInOut"
      }}

      className="
      flex
      justify-center
      items-center
      "
    >

      <div
        className="
        bg-gradient-to-br
        from-red-500
        to-pink-400
        p-8
        rounded-full
        shadow-2xl
        shadow-red-200
        "
      >

        <HeartPulse

          size={140}

          strokeWidth={1.8}

          className="
          text-white
          "
        />

      </div>


    </motion.div>

  );
}