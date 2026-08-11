import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
function App() {
  return (
    <>
      <Navbar />
      <main className="app-content">
        <AppRoutes />
      </main>
      <Footer />
    </>
  );
}

export default App
