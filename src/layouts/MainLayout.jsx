import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import ScrollToTop from "../components/ScrollToTop/ScrollToTop";

function MainLayout({ children }) {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="app-content">{children}</main>
      <Footer />
    </>
  );
}

export default MainLayout;
