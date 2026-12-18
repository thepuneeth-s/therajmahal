import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}
