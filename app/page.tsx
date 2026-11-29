import { AppProvider } from "@/components/AppProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Featured from "@/components/Featured";
import Explorer from "@/components/Explorer";
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import EnquiryForm from "@/components/EnquiryForm";
import Footer from "@/components/Footer";
import VenueModal from "@/components/VenueModal";
import CompareBar from "@/components/CompareBar";

export default function Home() {
  return (
    <AppProvider>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Featured />
        <Explorer />
        <Pricing />
        <HowItWorks />
        <Stats />
        <EnquiryForm />
      </main>
      <Footer />
      <VenueModal />
      <CompareBar />
    </AppProvider>
  );
}