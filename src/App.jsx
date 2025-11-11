import './App.css';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import NavigationBar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Footer from './components/Footer.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import TripListPage from './pages/Trips/TripListPage.jsx';
import TripDetailsPage from './pages/Trips/TripDetailsPage.jsx';
import TripForm from './pages/Trips/TripForm.jsx';
import TripIdeasPage from './pages/Trips/TripIdeasPage.jsx';
import HotelListPage from './pages/Hotels/HotelListPage.jsx';
import HotelDetailsPage from './pages/Hotels/HotelDetailsPage.jsx';
import HotelForm from './pages/Hotels/HotelForm.jsx';
import AttractionListPage from './pages/Attractions/AttractionListPage.jsx';
import AttractionDetailPage from './pages/Attractions/AttractionDetailPage.jsx';
import AttractionForm from './pages/Attractions/AttractionForm.jsx';
// import NearbyHotelsPage from './pages/Hotels/NearByHotelsPage.jsx';

const isAuthenticated = () => !!localStorage.getItem("accessToken");
const isAdmin = () => (localStorage.getItem("role") || "").toLowerCase() === "admin";

console.log("hello world")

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

          <Route path="/trip-ideas" element={<TripIdeasPage />} />
          <Route path="/things-to-do" element={<AttractionListPage />} />
          <Route path="/attractions/:id" element={<AttractionDetailPage />} />
          <Route
            path="/things-to-do/add"
            element={isAuthenticated() && isAdmin() ? <AttractionForm /> : <Navigate to="/login" />}
          />

          <Route
            path="/dashboard"
            element={isAuthenticated() ? (isAdmin() ? <AdminDashboard /> : <Dashboard />) : <Navigate to="/login" />}
          />
          <Route
            path="/admin"
            element={isAuthenticated() && isAdmin() ? <AdminDashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/trips"
            element={isAuthenticated() ? <TripListPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/trips/add"
            element={isAuthenticated() ? <TripForm /> : <Navigate to="/login" />}
          />
          <Route
            path="/trips/:id"
            element={isAuthenticated() ? <TripDetailsPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/hotels"
            element={isAuthenticated() ? <HotelListPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/hotels/add"
            element={isAuthenticated() && isAdmin() ? <HotelForm /> : <Navigate to="/login" />}
          />
          <Route
            path="/hotels/:id"
            element={isAuthenticated() ? <HotelDetailsPage /> : <Navigate to="/login" />}
          />
        </Routes>
      </div>
      {!hideNavAndFooter && <Footer />}
    </>
  );
}

export default App;
