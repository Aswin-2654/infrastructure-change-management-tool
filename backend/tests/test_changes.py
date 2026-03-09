import pytest


def test_change_creation(test_app):
    res = test_app.post("/changes", json={
        "title": "Open firewall port 443",
        "description": "Allow HTTPS inbound from internet",
        "change_type": "FIREWALL",
        "risk": "MEDIUM",
        "requested_by": "alice"
    })
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "PENDING"
    assert body["title"] == "Open firewall port 443"

def test_approval_validation(test_app):
    # Create a change
    c = test_app.post("/changes", json={
        "title": "Upgrade server",
        "description": "Kernel update on prod server",
        "change_type": "SERVER",
        "risk": "HIGH",
        "requested_by": "bob"
    }).json()

    # Try to approve with a non-existing approver
    res = test_app.post(f"/changes/{c['id']}/approve", json={
        "approver_id": "999",
        "comment": "ok"
    })
    # Our simplified test app returns error object; in your real app this would be HTTP 404.
    assert res.status_code == 200
    assert res.json()["status_code"] == 404

def test_change_creation(test_app):
    res = test_app.post("/changes", json={
        "title": "Open firewall port 443",
        "description": "Allow HTTPS inbound from internet",
        "change_type": "FIREWALL",
        "risk": "MEDIUM",
        "requested_by": "alice"
    })
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "PENDING"
    assert body["title"] == "Open firewall port 443"

def test_approval_validation(test_app):
    # Create a change
    c = test_app.post("/changes", json={
        "title": "Upgrade server",
        "description": "Kernel update on prod server",
        "change_type": "SERVER",
        "risk": "HIGH",
        "requested_by": "bob"
    }).json()

    # Try to approve with a non-existing approver
    res = test_app.post(f"/changes/{c['id']}/approve", json={
        "approver_id": "999",
        "comment": "ok"
    })
    # Our simplified test app returns error object; in your real app this would be HTTP 404.
    assert res.status_code == 200
    assert res.json()["status_code"] == 404
