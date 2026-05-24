import React, { useEffect, useState } from 'react'
import Login from './Componets/Auth/Login'
import EmployeeDashboard from './Componets/Dashboard/EmployeeDashboard'
import AdminDashboard from './Componets/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './Utils/LocalStorage'
// import { useState } from 'react'
const App = () => {
  // useEffect(()=>{
  //   // setLocalStorage();
  //   getLocalStorage();
  // })


const [user , setUser] = useState(null)

const handleLogin= (email,password) =>{
if(email )
}
  return (
   <>
   
   {!user ? <Login/> : ''}
   {/* <EmployeeDashboard/> */}
   {/* <AdminDashboard/> */}
   </>
  )
}

export default App
