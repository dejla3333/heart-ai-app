"use client";

import { motion } from "framer-motion";
import { AlertTriangle, HeartPulse, ShieldCheck } from "lucide-react";


interface Result {

  prediction:number;

  result:string;

  risk_percentage:number;

}


interface Props {

  result:Result;

}



export default function ResultCard({result}:Props){


const highRisk = result.prediction === 1;



return (

<motion.div

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.5
}}


className={`
mt-8
rounded-3xl
p-8
shadow-2xl
border
backdrop-blur
${

highRisk

?

"bg-red-50 border-red-200"

:

"bg-green-50 border-green-200"

}

`}

>


<div className="flex flex-col items-center text-center">


{/* Icon */}

<div

className={`

w-24

h-24

rounded-full

flex

items-center

justify-center

mb-5

${

highRisk

?

"bg-red-500"

:

"bg-green-500"

}

`}

>


{

highRisk

?

<AlertTriangle

size={50}

className="text-white"

/>

:

<ShieldCheck

size={50}

className="text-white"

/>

}


</div>





<h2

className={`

text-3xl

font-bold

${

highRisk

?

"text-red-600"

:

"text-green-600"

}

`}

>

{result.result}

</h2>




<p className="text-gray-500 mt-2">

Heart Disease AI Analysis

</p>





{/* Percentage */}


<div className="mt-8 w-full">


<div className="flex justify-between mb-2">


<span className="text-gray-600">

Risk Level

</span>


<span className="font-bold">

{result.risk_percentage}%

</span>


</div>



<div className="
w-full
h-4
bg-gray-200
rounded-full
overflow-hidden
">


<motion.div

initial={{
width:0
}}

animate={{
width:`${result.risk_percentage}%`
}}

transition={{
duration:1
}}


className={`
h-full
rounded-full
${

highRisk

?

"bg-red-500"

:

"bg-green-500"

}

`}

/>


</div>


</div>






{/* Message */}


<div className="mt-8">


{

highRisk

?

<div className="
bg-white
rounded-2xl
p-4
text-red-600
">

<HeartPulse
className="inline mr-2"
/>

High risk detected. Consider consulting a healthcare professional.

</div>


:

<div className="
bg-white
rounded-2xl
p-4
text-green-600
">

<HeartPulse
className="inline mr-2"
/>

Low risk detected. Maintain a healthy lifestyle.

</div>


}


</div>



</div>



</motion.div>


)

}