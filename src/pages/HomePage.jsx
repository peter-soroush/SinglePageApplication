import React from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";

function HomePage() {
  return (
    <>
      <NavBar />
      <h1>HomePage</h1>
      <Link to="/courses">Cources</Link>
    </>
  );
}

export default HomePage;
