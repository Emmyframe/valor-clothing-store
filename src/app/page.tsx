import AnnouncementBar from "@/components/AnnouncementBar";
import AdultsCollection from "@/components/AdultsCollection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import KidsCollection from "@/components/KidsCollection";
import Navbar from "@/components/Navbar";
import NewArrivals from "@/components/NewArrivals";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <NewArrivals />
        <AdultsCollection />
        <KidsCollection />
      </main>
      <Footer />
    </>
  );
}
