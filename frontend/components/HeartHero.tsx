"use client";

import { HeartPulse } from "lucide-react";
import { motion } from "framer-motion";


export default function HeartHero(){

return (

<div className="text-center">


<motion.div

animate={{
scale:[1,1.15,1]
}}

transition={{
duration:1,
repeat:Infinity
}}

>

<HeartPulse

size={160}

strokeWidth={1.5}

className="
text-red-500
mx-auto
"

/>

</motion.div>



<h1 className="
text-5xl
font-bold
text-red-600
mt-8
">

Heart Disease AI

</h1>



<p className="
text-gray-500
text-lg
mt-3
">

AI-powered heart risk prediction

</p>


</div>

)

}