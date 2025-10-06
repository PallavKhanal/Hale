
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Loginpage from "./pages/Loginpage";
import Exercise from "./pages/Exercise";
import Navbar from "./components/Navbar";
import Plan from "./pages/Plan.jsx";
import StartExercise from "./pages/StartExercise.jsx";
import DietPage from "./pages/DietPage.jsx";


function AppContent(){
  const location = useLocation();

  const showNavbar = location.pathname !== "/";

  return (
    <>
      {showNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/diet" element={<DietPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/exercise" element={<Exercise />} />
        <Route path ="/plan" element={<Plan/>}/>
        <Route path ="/startexe" element = {<StartExercise/>}/>
      </Routes>
    </>
  );
}

function App(){
  return(
    <Router>
      <AppContent/>
    </Router>
  );
}
export default App;