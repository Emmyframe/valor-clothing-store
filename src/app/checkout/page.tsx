import AnnouncementBar from "@/components/AnnouncementBar";
import CheckoutPage from "@/components/CheckoutPage";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Checkout() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <CheckoutPage />
      </main>
      <Footer />
    </>
  );
}
