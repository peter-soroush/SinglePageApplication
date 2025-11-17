import React from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
function Courses() {
  return (
    <div>
      <NavBar />
      <h1>Courses</h1>
      <Link to="../">HomePage</Link>
    </div>
  );
}

export default Courses;
