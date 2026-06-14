import AnnouncementBar from "@/components/AnnouncementBar";
import CartPage from "@/components/CartPage";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Cart() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <CartPage />
      </main>
      <Footer />
    </>
  );
}
