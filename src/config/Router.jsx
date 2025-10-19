import React, { useState } from "react";
import {
  BrowserRouter,
  Navigate,
  replace,
  Route,
  Routes,
} from "react-router-dom";
import Home from "../components/Authentication/Home";
import Login from "../components/Authentication/Login";
import Signup from "../components/Authentication/SignUp";
import { auth, onAuthStateChanged } from "./firebaseAuth";

const Router = () => {
  const [uid, setUid] = useState(null);

  onAuthStateChanged(auth, (user) => {
    if (user) {
      setUid(user.uid);
    } else {
      // User is signed out
      console.log("user is signed out");
    }
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={!uid ? <Navigate to="/login" replace /> : <Home />}
        />
        <Route
          path="/login"
          element={!uid ? <Navigate to="/login" replace /> : <Home />}
        />
        <Route
          path="/signup"
          element={!uid ? <Navigate to="/signup" replace /> : <Home />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
