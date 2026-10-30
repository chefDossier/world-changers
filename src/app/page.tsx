import Hero from "@/components/Hero";
import ReassuranceBar from "@/components/ReassuranceBar";
import Services from "@/components/Services";
import PersonnelClinic from "@/components/PersonnelClinic";
import CommercialHub from "@/components/CommercialHub";


export default function Home() {
  return (
    <>
      <Hero />
      <ReassuranceBar />
      <Services />
      <PersonnelClinic />
      <CommercialHub />
    </>
  );
}