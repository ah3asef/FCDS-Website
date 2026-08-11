<<<<<<< HEAD
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Events from "../pages/Events";
import News from "../pages/News";
import NewsDetails from "../pages/NewsDetails";
import Announcements from "../pages/Announcements";
import Faculty from "../pages/Faculty";
import Programs from "../pages/Programs";
import DepartmentDetails from "../pages/DepartmentsDetails";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/events" element={<Events />} />
      <Route path="/news" element={<News />} />
      <Route path="/news/:id" element={<NewsDetails />} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/faculty" element={<Faculty />} />
      <Route path="/programs" element={<Programs />} />
      <Route
        path="/departments/:name"
        element={<DepartmentDetails />}
      />      
    </Routes>
  );
}

=======
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Events from "../pages/Events";
import Contact from "../pages/Contact";
import News from "../pages/News";
import NewsDetails from "../pages/NewsDetails";
import Announcements from "../pages/Announcements";
import Faculty from "../pages/Faculty";
import Programs from "../pages/Programs";
import Departments from "../pages/Departments";
import DepartmentDetails from "../pages/DepartmentsDetails";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/events" element={<Events />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/news" element={<News />} />
      <Route path="/news/:id" element={<NewsDetails />} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/faculty" element={<Faculty />} />
      <Route path="/programs" element={<Programs />} />
      <Route path="/departments" element={<Departments />} />
      <Route
        path="/departments/:name"
        element={<DepartmentDetails />}
      />      
    </Routes>
  );
}

>>>>>>> 669b705 (add home,about,service feauture)
export default AppRoutes;