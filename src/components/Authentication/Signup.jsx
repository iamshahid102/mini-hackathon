import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { auth } from "../../config/firebaseAuth";
import { NavLink, useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [useremail, setUseremail] = useState("");
  const [userpassword, setUserpassord] = useState("");

//   const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault();
    createUserWithEmailAndPassword(auth, useremail, userpassword)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user.uid);

        setUsername("");
        setUseremail("");
        setUserpassord("");
        // navigate()
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage);
      });
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Create Account
      </h2>

      <form onSubmit={handleSignup} className="space-y-5">
        <div>
          <label className="block text-gray-700 mb-1">Full Name</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            value={useremail}
            onChange={(e) => setUseremail(e.target.value)}
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Password</label>
          <input
            value={userpassword}
            onChange={(e) => setUserpassord(e.target.value)}
            type="password"
            placeholder="********"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Sign Up
        </button>
      </form>

      <p className="text-center text-gray-600 mt-5">
        Already have an account?{" "}
        <NavLink to={"/login"}
          className="text-purple-600 font-semibold hover:underline"
        >
          Login
        </NavLink>
      </p>
    </div>
  );
}
