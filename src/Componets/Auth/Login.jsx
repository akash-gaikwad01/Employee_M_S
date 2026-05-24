import { useState } from "react";
import React from "react";

const Login = ({handleLogin}) => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email,password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className=" h-screen w-screen flex items-center justify-center">
      <div className="border-2 border-emerald-600 p-20  rounded-xl">
        <form
          onSubmit={submitHandler}
          className="flex flex-col items-center justify-center  "
        >
          <input
            className="  required  border-2 border-emerald-600 rounded-full  py-4 px-3 text-xl  outline-none bg-transparent  placeholder:text-gray-400 w-80 "
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            type="email"
            placeholder="Enter your email"
          />
          <input
            className=" required border-2 border-emerald-600 rounded-full py-4 px-3 text-xl outline-none bg-transparent placeholder:text-gray-400 mt-3 w-80"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            type="password"
            placeholder="Enter password"
          />

          <button className="mt-5 border-none bg-emerald-600 rounded-full py-4 px-7 text-xl text-white outline-none placeholder:text-gray-400 w-80">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
