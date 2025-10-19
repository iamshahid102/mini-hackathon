import { useState } from "react";
import Login from "./components/Authentication/Login";
import Signup from "./components/Authentication/SignUp";
import Router from "./config/Router";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      {/* <Navbar/> */}
      <Router />
    </div>
  );
}
