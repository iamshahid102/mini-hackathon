import { signInWithEmailAndPassword } from "firebase/auth";
import { NavLink, useNavigate } from "react-router-dom";
import { auth } from "../../config/firebaseAuth";
import { useState } from "react";

export default function Login() {
  const [useremail, setUseremail] = useState("");
  const [userpassword, setUserpassword] = useState("");
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault();

    signInWithEmailAndPassword(auth, useremail, userpassword)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user.uid);
        navigate("/")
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
        Login
      </h2>

      <form onSubmit={handleLogin} className="space-y-5">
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
            onChange={(e) => setUserpassword(e.target.value)}
            type="password"
            placeholder="********"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Login
        </button>
      </form>

      <p className="text-center text-gray-600 mt-5">
        Don't have an account?{" "}
        <NavLink
          to={"/signup"}
          className="text-indigo-600 font-semibold hover:underline"
        >
          Sign up
        </NavLink>
      </p>
    </div>
  );
}
