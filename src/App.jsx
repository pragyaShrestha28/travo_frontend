import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import NavigationBar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Footer from './components/Footer.jsx';


function App() {
  const location = useLocation();

  const hideNavAndFooter =
    location.pathname === "/login" || location.pathname === "/signup";

  return (
    <>
      {!hideNavAndFooter && <NavigationBar />}
      <div className="page-container">
              <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      </div>


      {!hideNavAndFooter && <Footer />}
    </>
  );
}

export default App;
