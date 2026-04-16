import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestContactAPI:
    """SkySpray contact form API tests"""

    def test_root(self):
        r = requests.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        assert "SkySpray" in r.json().get("message", "")

    def test_post_contact(self):
        payload = {
            "name": "TEST_John Farmer",
            "email": "test_john@example.com",
            "phone": "519-555-1234",
            "farm_size": "500 acres",
            "service_needed": "Crop Scouting",
            "message": "Test submission"
        }
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 200
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert "id" in data
        assert "created_at" in data

    def test_get_contacts(self):
        r = requests.get(f"{BASE_URL}/api/contact")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)

    def test_post_contact_minimal(self):
        """Only required fields"""
        r = requests.post(f"{BASE_URL}/api/contact", json={"name": "TEST_Min", "email": "min@test.com"})
        assert r.status_code == 200

    def test_post_contact_missing_required(self):
        """Missing name should return 422"""
        r = requests.post(f"{BASE_URL}/api/contact", json={"email": "test@test.com"})
        assert r.status_code == 422
