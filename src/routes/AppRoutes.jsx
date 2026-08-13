import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Events from "../pages/Events";
import News from "../pages/News";
import NewsDetails from "../pages/NewsDetails";
import Announcements from "../pages/Announcements";
import Faculty from "../pages/Faculty";
import FacultyDetails from "../pages/FacultyDetails";
import Programs from "../pages/Programs";
import Contact from "../pages/Contact";
import Departments from "../pages/Departments";
import DepartmentDetails from "../pages/DepartmentsDetails";
import NotFound from "../pages/NotFound";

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
      <Route path="/faculty/:id" element={<FacultyDetails />} />
      <Route path="/programs" element={<Programs />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/departments" element={<Departments />} />
      <Route path="/departments/:name" element={<DepartmentDetails />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
