"use client";

import { useState } from "react";
import { HeartPulse, Activity, User, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";
import ResultCard from "./ResultCard";


interface Result {
  prediction:number;
  result:string;
  risk_percentage:number;
}


export default function PatientForm(){


const [loading,setLoading]=useState(false);

const [result,setResult]=useState<Result|null>(null);



const [form,setForm]=useState({

age:50,
sex:1,
cp:0,
trestbps:120,
chol:200,
fbs:0,
restecg:0,
thalach:150,
exang:0,
oldpeak:1

});



function handleChange(
e:React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
){

setForm({

...form,

[e.target.name]:Number(e.target.value)

});

}



async function predict(){

setLoading(true);


try{

const res=await fetch(
"http://127.0.0.1:8000/predict",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(form)

}

);


const data=await res.json();

setResult(data);


}

catch(error){

console.log(error);

}

finally{

setLoading(false);

}


}




return (

<motion.div

initial={{opacity:0,y:30}}

animate={{opacity:1,y:0}}

className="
bg-white
rounded-3xl
shadow-2xl
p-8
border
border-red-100
"

>


{/* Header */}

<div className="
flex
items-center
gap-3
mb-8
">


<div className="
bg-red-100
p-3
rounded-2xl
">

<HeartPulse
className="text-red-500"
/>

</div>


<div>

<h2 className="
text-2xl
font-bold
text-gray-800
">

Patient Analysis

</h2>


<p className="
text-gray-500
">

Enter medical information

</p>


</div>


</div>




{/* Personal */}

<Section
icon={<User/>}
title="Patient Information"
/>


<div className="grid md:grid-cols-2 gap-5">


<Input
label="Age"
name="age"
value={form.age}
onChange={handleChange}
/>


<Select
label="Gender"
name="sex"
value={form.sex}
onChange={handleChange}
options={[
["0","Female"],
["1","Male"]
]}
/>


</div>





{/* Heart Data */}

<Section
icon={<Activity/>}
title="Heart Measurements"
/>



<div className="
grid
md:grid-cols-2
gap-5
">


<Input
label="Blood Pressure"
name="trestbps"
value={form.trestbps}
onChange={handleChange}
/>


<Input
label="Cholesterol"
name="chol"
value={form.chol}
onChange={handleChange}
/>


<Input
label="Maximum Heart Rate"
name="thalach"
value={form.thalach}
onChange={handleChange}
/>


<Input
label="Old Peak"
name="oldpeak"
value={form.oldpeak}
onChange={handleChange}
/>


</div>





{/* Symptoms */}

<Section
icon={<Stethoscope/>}
title="Clinical Information"
/>



<div className="
grid
md:grid-cols-2
gap-5
">


<Select
label="Chest Pain"
name="cp"
value={form.cp}
onChange={handleChange}
options={[
["0","Typical"],
["1","Atypical"],
["2","Non-anginal"],
["3","Asymptomatic"]
]}
/>


<Select
label="Blood Sugar"
name="fbs"
value={form.fbs}
onChange={handleChange}
options={[
["0","Normal"],
["1","High"]
]}
/>


<Select
label="ECG"
name="restecg"
value={form.restecg}
onChange={handleChange}
options={[
["0","Normal"],
["1","ST abnormality"],
["2","Hypertrophy"]
]}
/>


<Select
label="Exercise Angina"
name="exang"
value={form.exang}
onChange={handleChange}
options={[
["0","No"],
["1","Yes"]
]}
/>


</div>





<button

onClick={predict}

className="
mt-10
w-full
py-4
rounded-2xl
text-white
font-bold
text-lg
bg-gradient-to-r
from-red-500
to-pink-500
shadow-lg
hover:scale-[1.02]
transition
"

>

{

loading

?

"Analyzing Heart Data..."

:

"❤️ Predict Heart Risk"

}


</button>




{

result &&

<ResultCard result={result}/>

}



</motion.div>


)

}






function Section({icon,title}:any){

return (

<div className="
flex
items-center
gap-2
mt-8
mb-4
text-red-600
font-bold
">

{icon}

<h3>{title}</h3>

</div>

)

}







function Input({label,name,value,onChange}:any){

return (

<div>

<label className="
text-sm
text-gray-600
">

{label}

</label>


<input

type="number"

name={name}

value={value}

onChange={onChange}

className="
mt-2
w-full
rounded-xl
border
p-3
focus:ring-2
focus:ring-red-400
outline-none
"

/>


</div>

)

}





function Select({label,name,value,onChange,options}:any){

return (

<div>

<label className="
text-sm
text-gray-600
">

{label}

</label>


<select

name={name}

value={value}

onChange={onChange}

className="
mt-2
w-full
rounded-xl
border
p-3
bg-white
"

>

{

options.map((o:string[],i:number)=>(

<option
key={i}
value={o[0]}
>

{o[1]}

</option>

))

}


</select>


</div>

)

}