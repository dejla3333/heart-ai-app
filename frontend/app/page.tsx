import Heart3D from "@/components/Heart3D";
import PatientForm from "../components/PatientForm";

export default function Home() {

  return (

    <main className="
    min-h-screen
    bg-gradient-to-br
    from-white
    via-red-50
    to-white
    flex
    flex-col
    items-center
    justify-center
    p-6
    ">

      <Heart3D />

      <div className="mt-10 w-full max-w-xl">
        <PatientForm />
      </div>

    </main>

  );
}