import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import CheckoutSuccessClient from "./CheckoutSuccessPage";

export default function CheckoutSuccess() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <CheckoutSuccessClient />
      </main>
      <Footer />
    </>
  );
}
