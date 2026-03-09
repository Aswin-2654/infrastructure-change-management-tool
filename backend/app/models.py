# MongoDB Models (schemas are defined in schemas.py)
# This file is kept for reference of data models
#
# User Document Structure:
# {
#     "_id": ObjectId,
#     "email": str,
#     "password": str (hashed),
#     "role": "REQUESTER" | "APPROVER"
# }
#
# ChangeRequest Document Structure:
# {
#     "_id": ObjectId,
#     "title": str,
#     "description": str,
#     "change_type": str,
#     "priority": "LOW" | "MEDIUM" | "HIGH",
#     "planned_date": str (ISO datetime),
#     "requested_by": str (email),
#     "status": "PENDING" | "APPROVED" | "REJECTED",
#     "created_at": datetime,
#     "approved_by": str | None,
#     "approved_at": datetime | None,
#     "comments": str | None
# }
