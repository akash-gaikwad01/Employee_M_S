import React, { useEffect, useState, useContext } from "react";
import Login from "./Componets/Auth/Login";
import EmployeeDashboard from "./Componets/Dashboard/EmployeeDashboard";
import AdminDashboard from "./Componets/Dashboard/AdminDashboard";
import { getLocalStorage, setLocalStorage } from "./Utils/LocalStorage";
import { AuthContext } from "./Context/AuthProvider";

const App = () => {

  // useEffect(() => {
  //   // setLocalStorage();
  //   getLocalStorage();
  // }, [])

  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);

  const authData = useContext(AuthContext);

  const handleLogin = (email, password) => {

    if (email == "admin@me.com" && password == "123") {

      setAdmin("admin");

    } 
    else if (
      authData?.userData?.employees?.find(
        (e) => email == e.email && e.password == password
      )
    ) {

      setUser("employee");

    } 
    else {

      alert("invalid credentials");

    }
  };

  return (
    <>

      {!user && !admin ? (
        <Login handleLogin={handleLogin} />
      ) : ""}

      {user ? <EmployeeDashboard /> : ""}

      {admin ? <AdminDashboard /> : ""}

    </>
  );
};

export default App;