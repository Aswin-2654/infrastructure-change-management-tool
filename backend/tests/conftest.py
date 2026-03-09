import pytest
from fastapi import FastAPI, Depends
from fastapi.testclient import TestClient
from datetime import datetime, timezone
from enum import Enum


# Minimal enums for test
class ChangeStatus(str, Enum):
    PENDING = "PENDING"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"


# Fake repo for testing
class FakeRepo:
    def __init__(self):
        self.approvers = {}
        self.changes = {}
        self._id = 0

    def _new_id(self):
        self._id += 1
        return str(self._id)

    async def create_approver(self, data):
        aid = self._new_id()
        doc = {"id": aid, **data}
        self.approvers[aid] = doc
        return doc

    async def create_change(self, data):
        cid = self._new_id()
        now = datetime.now(timezone.utc)
        doc = {
            "id": cid,
            **data,
            "status": ChangeStatus.PENDING,
            "created_at": now,
            "approved_by": None,
            "decision_at": None,
            "decision_comment": None,
        }
        self.changes[cid] = doc
        return doc

    async def list_changes(self, status=None):
        items = list(self.changes.values())
        if status:
            items = [c for c in items if c["status"] == status]
        return items

    async def approve_change(self, change_id, decision):
        if decision["approver_id"] not in self.approvers:
            raise ValueError("APPROVER_NOT_FOUND")
        if change_id not in self.changes:
            raise ValueError("CHANGE_NOT_FOUND")
        if self.changes[change_id]["status"] != ChangeStatus.PENDING:
            raise ValueError("CHANGE_NOT_PENDING")

        self.changes[change_id]["status"] = ChangeStatus.APPROVED
        self.changes[change_id]["approved_by"] = decision["approver_id"]
        self.changes[change_id]["decision_at"] = datetime.now(timezone.utc)
        self.changes[change_id]["decision_comment"] = decision.get("comment")
        return self.changes[change_id]


# Build a small test app with same endpoints shape
@pytest.fixture
def test_app():
    app = FastAPI()
    repo = FakeRepo()

    def get_repo():
        return repo

    @app.post("/approvers")
    async def create_approver(payload: dict, r=Depends(get_repo)):
        return await r.create_approver(payload)

    @app.post("/changes")
    async def submit_change(payload: dict, r=Depends(get_repo)):
        return await r.create_change(payload)

    @app.get("/changes")
    async def list_changes(status: str | None = None, r=Depends(get_repo)):
        return await r.list_changes(status=status)

    @app.post("/changes/{change_id}/approve")
    async def approve(change_id: str, payload: dict, r=Depends(get_repo)):
        try:
            return await r.approve_change(change_id, payload)
        except ValueError as e:
            code = str(e)
            if code == "APPROVER_NOT_FOUND":
                return {"error": "Approver not found", "status_code": 404}
            if code == "CHANGE_NOT_PENDING":
                return {"error": "Only PENDING changes can be approved/rejected", "status_code": 400}
            raise

    app.state.repo = repo
    return TestClient(app)
