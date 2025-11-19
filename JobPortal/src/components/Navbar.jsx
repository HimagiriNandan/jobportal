import { useState } from "react";
import "../styles/Navbar.css";
import jp from "../assets/jp.svg";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { deleteUser } from "../store/user";
import {clearResponses} from "../store/responses";
import {clearQuestions} from "../store/questions";

const Navbar = () => {
  const [openProfile, setOpenProfile] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const dispatch = useDispatch();

  const user = useSelector((state) => state.user?.user);
  const name = user?.name || "User";

  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (path) => {
    navigate(path);
    setOpenMenu(false); // close mobile menu
  };

  const handleLogout = async () => {
    try{
      const res = await axios.post("http://localhost:5000/api/logout", {}, {
        withCredentials: true,
      });
      if(res.status === 200){
        navigate("/login");
        dispatch(deleteUser());
        dispatch(clearResponses());
        dispatch(clearQuestions());
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="navbar">
      {/* Left Section */}
      <div className="nav-left">
        <img
          src={jp}
          alt="logo"
          className="logo-img"
          onClick={() => handleNavigate("/dashboard")}
        />

        {/* Mobile Hamburger */}
        <div className="hamburger" onClick={() => setOpenMenu(!openMenu)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Center Nav Links */}
      <ul className={`nav-links ${openMenu ? "show" : ""}`}>
        <li
          className={location.pathname === "/jobs" ? "active" : ""}
          onClick={() => handleNavigate("/dashboard")}
        >
          Jobs
        </li>

        <li
          className={location.pathname === "/roadmap" ? "active" : ""}
          onClick={() => handleNavigate("/roadmap")}
        >
          Roadmap
        </li>

        <li
          className={location.pathname === "/preferences" ? "active" : ""}
          onClick={() => handleNavigate("/questions")}
        >
          Prefs
        </li>

        <li
          className={location.pathname === "/about" ? "active" : ""}
          onClick={() => handleNavigate("/about")}
        >
          About
        </li>
      </ul>

      {/* Right Profile Section */}
      <div
        className="nav-profile"
        onClick={() => setOpenProfile(!openProfile)}
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
          alt="profile"
          className="profile-icon"
        />

        {openProfile && (
          <div className="dropdown">
            <p className="user-name">{name}</p>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
