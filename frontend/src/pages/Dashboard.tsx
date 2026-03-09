import ChangeForm from "../components/ChangeForm";
import StatusList from "../components/StatusList";
import ApprovalDashboard from "../components/ApprovalDashboard";
import { getUser, logout } from "../auth/auth";

export default function Dashboard() {
  const user = getUser();

  return (
    <div className="container">
      <h1>Infrastructure Change Management</h1>

      <button onClick={logout}>Logout</button>

      {/* REQUESTER VIEW */}
      {user?.role === "REQUESTER" && (
        <>
          <ChangeForm />
          <StatusList />
        </>
      )}

      {/* APPROVER VIEW */}
      {user?.role === "APPROVER" && (
        <ApprovalDashboard />
      )}
    </div>
  );
}
