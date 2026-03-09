import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChangeForm from "./components/ChangeForm";
import StatusList from "./components/StatusList";
import ApprovalDashboard from "./components/ApprovalDashboard";
import ToastContainer from "./components/ToastContainer";
import { getRole, logout } from "./auth/auth";
import "./App.css";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );
  const [register, setRegister] = useState(false);

  const role = getRole();

 
  if (!loggedIn) {
    return (
      <>
        <ToastContainer />
        {register ? (
          <Register onDone={() => setRegister(false)} />
        ) : (
          <Login
            onSuccess={() => setLoggedIn(true)}
            onRegister={() => setRegister(true)}
          />
        )}
      </>
    );
  }

  return (
    <div className="container">
      <ToastContainer />
      <header className="app-header">
        <h1>Infrastructure Change Management</h1>
        <div className="header-info">
          <span className="user-role">{role}</span>
          <button onClick={() => {
            logout();
            setLoggedIn(false);
          }} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <main className="app-main">
        {role === "REQUESTER" && <ChangeForm />}
        <StatusList />
        {role === "APPROVER" && <ApprovalDashboard />}
      </main>
    </div>
  );
}
