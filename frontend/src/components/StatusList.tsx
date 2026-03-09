import { useEffect, useState } from "react";
import api from "../api/api";
import { showToast } from "../utils/toast";
import type { ChangeRequest } from "../types";
import "./css/StatusList.css";

export default function StatusList() {
  const [changes, setChanges] = useState<ChangeRequest[]>([]);
  const [searchId, setSearchId] = useState("");
  const [filteredChanges, setFilteredChanges] = useState<ChangeRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadChanges();
  }, []);

  const loadChanges = async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/changes");
      setChanges(res.data);
      setFilteredChanges(res.data);
    } catch (error: any) {
      showToast("Failed to load changes", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchId(query);
    if (!query.trim()) {
      setFilteredChanges(changes);
      return;
    }

    const filtered = changes.filter(
      (change) =>
        change.id.toLowerCase().includes(query.toLowerCase()) ||
        change.title.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredChanges(filtered);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString();
  };

  const getStatusClass = (status: string) => {
    return `status-${status.toLowerCase()}`;
  };

  const getPriorityClass = (priority: string) => {
    return `priority-${priority.toLowerCase()}`;
  };

  return (
    <div className="card status-list">
      <h2>Track Change Requests</h2>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by Request ID or Title..."
          value={searchId}
          onChange={(e) => handleSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {isLoading ? (
        <p className="loading">Loading changes...</p>
      ) : filteredChanges.length === 0 ? (
        <p className="empty-state">
          {searchId ? "No matching requests found" : "No change requests yet"}
        </p>
      ) : (
        <div className="changes-grid">
          {filteredChanges.map((change) => (
            <div key={change.id} className="change-card">
              <div className="card-header">
                <div>
                  <h3>{change.title}</h3>
                  <code className="request-id">ID: {change.id}</code>
                </div>
                <span className={`status-badge ${getStatusClass(change.status)}`}>
                  {change.status}
                </span>
              </div>

              <div className="card-body">
                <p className="description">{change.description}</p>

                <div className="card-meta">
                  <div className="meta-item">
                    <label>Type:</label>
                    <span>{change.change_type}</span>
                  </div>
                  <div className="meta-item">
                    <label>Priority:</label>
                    <span className={`priority-badge ${getPriorityClass(change.priority)}`}>
                      {change.priority}
                    </span>
                  </div>
                </div>

                <div className="card-dates">
                  <div className="date-item">
                    <label>Requested:</label>
                    <span>{formatDate(change.created_at)}</span>
                  </div>
                  <div className="date-item">
                    <label>Planned:</label>
                    <span>{formatDate(change.planned_date)}</span>
                  </div>
                </div>

                {change.approved_by && (
                  <div className="approval-info">
                    <label>Approved by:</label>
                    <span>{change.approved_by}</span>
                    {change.approved_at && (
                      <span className="date">
                        on {formatDate(change.approved_at)}
                      </span>
                    )}
                  </div>
                )}

                {change.comments && (
                  <div className="comments">
                    <label>Comments:</label>
                    <p>{change.comments}</p>
                  </div>
                )}
              </div>

              <div className="card-footer">
                <span className="requested-by">
                  Requested by: {change.requested_by}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
