from fastapi import APIRouter, Depends
from app.schemas import ChangeCreate, ChangeAction
from app.auth.dependencies import get_current_user, require_approver
from app import crud

router = APIRouter(prefix="/changes", tags=["Changes"])


@router.post("")
async def submit_change(
    data: ChangeCreate,
    user=Depends(get_current_user)
):
    change = await crud.create_change(data.model_dump(), user["email"])


    return {
        "id": change["id"],
        "title": change["title"],
        "description": change["description"],
        "change_type": change["change_type"],
        "priority": change.get("priority", "MEDIUM"),
        "planned_date": change["planned_date"],
        "status": change["status"],
        "requested_by": change["requested_by"],
        "created_at": change["created_at"],
        "approved_by": None,
        "approved_at": None,
        "comments": None
    }


@router.get("")
async def fetch_changes(
    status: str | None = None,
    user=Depends(get_current_user)
):
    changes = await crud.get_changes(user, status)


    return [
        {
            "id": c["id"],
            "title": c["title"],
            "description": c["description"],
            "change_type": c["change_type"],
            "priority": c.get("priority", "MEDIUM"),
            "planned_date": c.get("planned_date", None),

            "status": c["status"],
            "requested_by": c["requested_by"],
            "created_at": c["created_at"],
            "approved_by": c.get("approved_by"),
            "approved_at": c.get("approved_at"),
            "comments": c.get("comments")
        }
        for c in changes
    ]


@router.put("/{change_id}/action")
async def approve_change(
    change_id: str,
    action: ChangeAction,
    user=Depends(require_approver)
):
    change = await crud.update_change(
        change_id,
        action.action,
        user["email"],
        action.comments
    )

    # Explicit response mapping
    return {
        "id": change["id"],
        "title": change["title"],
        "description": change["description"],
        "change_type": change["change_type"],
        "priority": change.get("priority", "MEDIUM"),
        "planned_date": change["planned_date"],
        "status": change["status"],
        "requested_by": change["requested_by"],
        "created_at": change["created_at"],
        "approved_by": change["approved_by"],
        "approved_at": change["approved_at"],
        "comments": change["comments"]
    }
