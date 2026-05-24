import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import AuthContext from "./Context/AuthContext";
import TaskContext from "./Context/TaskContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  
  
  
  <React.StrictMode>
    <AuthContext>
     <TaskContext>
       <App />
     </TaskContext>
    </AuthContext>
  </React.StrictMode>,
);
