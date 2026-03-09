import { useEffect, useState } from "react";
import api from "../api/api";
import Modal from "./Modal";
import { showToast } from "../utils/toast";
import type { ChangeRequest } from "../types";
import "./css/ApprovalDashboard.css";

export default function ApprovalDashboard() {
  const [changes, setChanges] = useState<ChangeRequest[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [selectedChange, setSelectedChange] = useState<ChangeRequest | null>(null);
  const [modalAction, setModalAction] = useState<"APPROVED" | "REJECTED" | null>(null);
  const [showModal, setShowModal] = useState(false);

  const loadChanges = async () => {
    setIsLoading(true);
    try {
      const url = statusFilter ? `/changes?status=${statusFilter}` : "/changes";
      console.log("Loading changes from:", url);
      const res = await api.get(url);
      console.log("Changes response:", res.data);
      setChanges(res.data);
    } catch (error: any) {
      console.error("Error loading changes:", error);
      showToast(
        error.response?.data?.detail || "Failed to load changes. Please check the console for details.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadChanges();
  }, [statusFilter]);

  const openActionModal = (change: ChangeRequest, action: "APPROVED" | "REJECTED") => {
    setSelectedChange(change);
    setModalAction(action);
    setShowModal(true);
  };

  const confirmAction = async () => {
    if (!selectedChange || !modalAction) return;

    try {
      await api.put(`/changes/${selectedChange.id}/action`, {
        action: modalAction,
        comments: "",
      });

      showToast(
        `Change ${modalAction.toLowerCase()} successfully!`,
        "success"
      );
      setShowModal(false);
      setSelectedChange(null);
      setModalAction(null);
      loadChanges();
    } catch (error: any) {
      showToast(
        error.response?.data?.detail || "Failed to update change",
        "error"
      );
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString();
  };

  const getPriorityClass = (priority: string) => {
    return `priority-${priority.toLowerCase()}`;
  };

  const getStatusClass = (status: string) => {
    return `status-${status.toLowerCase()}`;
  };

  return (
    <div className="card approval-dashboard">
      <h2>Approval Dashboard</h2>

      <div className="dashboard-controls">
        <div className="filter-group">
          <label>Filter by Status:</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Changes</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <p className="loading">Loading changes...</p>
      ) : changes.length === 0 ? (
        <p className="empty-state">
          {statusFilter ? `No ${statusFilter.toLowerCase()} changes` : "No changes found"}
        </p>
      ) : (
        <div className="table-container">
          <table className="changes-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Priority</th>
                <th>Requested By</th>
                <th>Planned Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {changes.map((change) => (
                <tr key={change.id} className="change-row">
                  <td className="title-cell">
                    <div className="title-info">
                      <strong>{change.title}</strong>
                      <small>{change.description.substring(0, 50)}...</small>
                    </div>
                  </td>
                  <td>{change.change_type}</td>
                  <td>
                    <span className={`priority-badge ${getPriorityClass(change.priority)}`}>
                      {change.priority}
                    </span>
                  </td>
                  <td>{change.requested_by}</td>
                  <td>{formatDate(change.planned_date)}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(change.status)}`}>
                      {change.status}
                    </span>
                  </td>
                  <td className="actions-cell">
                    {change.status === "PENDING" && (
                      <div className="action-buttons">
                        <button
                          className="btn-approve"
                          onClick={() => openActionModal(change, "APPROVED")}
                          title="Approve this change"
                        >
                          ✓ Approve
                        </button>
                        <button
                          className="btn-reject"
                          onClick={() => openActionModal(change, "REJECTED")}
                          title="Reject this change"
                        >
                          ✕ Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={showModal}
        title={`${modalAction} Change Request`}
        message={`Are you sure you want to ${modalAction?.toLowerCase()} "${selectedChange?.title}"?`}
        confirmText={modalAction || "Confirm"}
        cancelText="Cancel"
        onConfirm={confirmAction}
        onCancel={() => {
          setShowModal(false);
          setSelectedChange(null);
          setModalAction(null);
        }}
        isDangerous={modalAction === "REJECTED"}
      />
    </div>
  );
}
