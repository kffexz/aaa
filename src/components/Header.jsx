import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import logo from "../assets/logo.png";

export default function Header() {
  return (
    <header className="header">
      <div className="logoArea">
        <img src={logo} alt="Logo TCC" className="logo" />
        <h1>Gym Warriors - TCC</h1>
      </div>
      <nav>
        <Link to="/tema">
          <button className="navBtn">Tema</button>
        </Link>
        <Link to="/time">
          <button className="navBtn">Equipe</button>
        </Link>
      </nav>
    </header>
  );
}
