import "./App.css";
import AllBook from "./users/pages/AllBook.jsx";
import Home from "./users/pages/Home.jsx";
import Career from "./users/pages/Career.jsx";
import Contact from "./users/pages/Contact.jsx";
import Auth from "./pages/Auth.jsx";
import ViewBook from "../src/users/pages/ViewBook.jsx";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./Admin/pages/Dashboard.jsx";
import Resource from "./Admin/pages/Resource.jsx";
import Profile from "../src/users/pages/Profile.jsx";
import Settings from "./Admin/pages/Settings.jsx";
import MathBubbleGame from "./pages/math.jsx";
function App() {
  return (
    <>
      <Routes>
        <Route path="/math" element={<MathBubbleGame />}></Route>
        <Route path="/" element={<Home />}></Route>
        <Route path="/all-books" element={<AllBook />}></Route>
        <Route path="/career" element={<Career />}></Route>
        <Route path="/login" element={<Auth />}></Route>
        <Route path="/register" element={<Auth register />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        {/* user */}
        <Route path="/all-Books/:id/view" element={<ViewBook />}></Route>
        <Route path="/Profile" element={<Profile />}></Route>
        {/* admin */}
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/resource" element={<Resource />} />
        <Route path="/admin/settings" element={<Settings />} />
      </Routes>
    </>
  );
}

export default App;
