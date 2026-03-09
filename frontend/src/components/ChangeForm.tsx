import { useState } from "react";
import api from "../api/api";
import { showToast } from "../utils/toast";
import { getUser } from "../auth/auth";
import "./css/ChangeForm.css";

export default function ChangeForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [changeType, setChangeType] = useState("FIREWALL");
  const [priority, setPriority] = useState("MEDIUM");
  const [plannedDate, setPlannedDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const user = getUser();

  const submit = async () => {
    if (!title.trim() || !description.trim() || !plannedDate) {
      showToast("Please fill all required fields", "warning");
      return;
    }

    setIsLoading(true);
    try {
      await api.post("/changes", {
        title,
        description,
        change_type: changeType,
        priority,
        planned_date: plannedDate,
      });

      showToast("Change request submitted successfully!", "success");
      setTitle("");
      setDescription("");
      setChangeType("FIREWALL");
      setPriority("MEDIUM");
      setPlannedDate("");
    } catch (error: any) {
      showToast(
        error.response?.data?.detail || "Failed to submit change request",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card change-form">
      <h3>Submit Infrastructure Change Request</h3>

      <div className="form-group">
        <label>Title *</label>
        <input
          placeholder="e.g., Add firewall rule for new service"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Description *</label>
        <textarea
          placeholder="Provide detailed description of the change"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Change Type *</label>
          <select
            value={changeType}
            onChange={(e) => setChangeType(e.target.value)}
          >
            <option value="FIREWALL">Firewall Rule Change</option>
            <option value="SERVER">Server Upgrade</option>
            <option value="NETWORK">Network Change</option>
            <option value="DATABASE">Database Change</option>
            <option value="APPLICATION">Application Change</option>
            <option value="SECURITY">Security Patch</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Priority *</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Planned Date *</label>
          <input
            type="datetime-local"
            value={plannedDate}
            onChange={(e) => setPlannedDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Requested By</label>
          <input
            type="text"
            value={user?.email || ""}
            disabled
          />
        </div>
      </div>

      <button onClick={submit} disabled={isLoading} className="btn-primary">
        {isLoading ? "Submitting..." : "Submit Change Request"}
      </button>
    </div>
  );
}
