export interface ChangeRequest {
  id: string;
  title: string;
  description: string;
  change_type: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  planned_date: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  requested_by: string;
  created_at: string;
  approved_by?: string;
  approved_at?: string;
  comments?: string;
}