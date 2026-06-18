import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import CheckoutCancelPage from "./CheckoutCancelPage";

export default function CheckoutCancel() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <CheckoutCancelPage />
      </main>
      <Footer />
    </>
  );
}
