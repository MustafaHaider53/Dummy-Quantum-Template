# services/basiq_intgration.py
import requests
import time


class BasiqIntegration:
    def __init__(self, api_key):
        self.api_key = api_key
        self.base_url = "https://au-api.basiq.io"

    def generate_access_token(self):
        try:
            headers = {
                "Authorization": f"Basic {self.api_key}",
                "basiq-version": "3.0",
                "Content-Type": "application/x-www-form-urlencoded",
            }
            response = requests.post(
                f"{self.base_url}/token",
                headers=headers,
                data={"scope": "SERVER_ACCESS"},
            )
            if response.status_code == 200:
                return response.json().get("access_token")
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error generating access token: {str(e)}")

    def get_user_list(self, access_token):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.get(f"{self.base_url}/users", headers=headers)
            if response.status_code == 200:
                return response.json()
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error fetching user list: {str(e)}")

    def get_account_list(self, user_id, access_token):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.get(
                f"{self.base_url}/users/{user_id}/accounts", headers=headers
            )
            if response.status_code == 200:
                return response.json()
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error fetching account list: {str(e)}")

    def update_user(self, mobile_number, access_token, basiq_user_id):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.post(  # noqa: F841
                f"{self.base_url}/users/{basiq_user_id}",
                headers=headers,
                json={"mobile": mobile_number},
            )
        except Exception as e:
            raise Exception(f"Error fetching account list: {str(e)}")

    def create_user(self, email, mobile_number, access_token):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.post(
                f"{self.base_url}/users",
                headers=headers,
                json={"email": email, "mobile": mobile_number},
            )
            if response.status_code == 201:
                return response.json()
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error creating user: {str(e)}")

    def create_auth_link(
        self, user_id, mobile_number, access_token, institution_id=None
    ):
        try:
            payload = {"mobile": mobile_number}

            if institution_id:
                payload["institution"] = {"id": institution_id}
                payload["options"] = {
                    "accountSelection": {"type": "multiple", "selectedAccountIds": []}
                }

            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.post(
                f"{self.base_url}/users/{user_id}/auth_link",
                headers=headers,
                json=payload,
            )
            if response.status_code == 201:
                return response.json()
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error creating auth link: {str(e)}")

    def get_connections_list(self, user_id, access_token):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.get(
                f"{self.base_url}/users/{user_id}/connections", headers=headers
            )
            if response.status_code == 200:
                return response.json()
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error fetching connections list: {str(e)}")

    def get_consents_list(self, user_id, access_token):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.get(
                f"{self.base_url}/users/{user_id}/consents", headers=headers
            )
            if response.status_code == 200:
                return response.json()
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error fetching consents list: {str(e)}")

    def delete_consent(self, user_id, consent_id, access_token):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.delete(
                f"{self.base_url}/users/{user_id}/consents/{consent_id}",
                headers=headers,
            )
            if response.status_code in [200, 204]:
                return True
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error deleting consent: {str(e)}")

    def check_integration_status(self, user_id, access_token, max_checks=10, delay=3):
        for check in range(max_checks):
            print(f"Checking integration status ({check + 1}/{max_checks})...")

            try:
                accounts_data = self.get_account_list(user_id, access_token)
                if accounts_data.get("data") and len(accounts_data["data"]) > 0:
                    return (
                        "completed",
                        len(accounts_data["data"]),
                        f"{len(accounts_data['data'])} accounts linked",
                    )
                connections_data = self.get_connections_list(user_id, access_token)
                if connections_data.get("data"):
                    for connection in connections_data["data"]:
                        status = connection.get("status")
                        if status == "active":
                            print("Connection active, waiting for accounts...")
                            time.sleep(delay)
                            continue
                        elif status in ["failed", "disconnected", "invalid"]:
                            return "failed", 0, f"Connection failed: {status}"
                consents_data = self.get_consents_list(user_id, access_token)
                if consents_data.get("data"):
                    for consent in consents_data["data"]:
                        if consent.get("status") == "active":
                            print("Consent approved, waiting for accounts...")
                            time.sleep(delay)
                            continue
                time.sleep(delay)
            except Exception as e:
                print(f"Error checking status: {e}")
                time.sleep(delay)
        return "timeout", 0, "No accounts linked after waiting period"


    def list_transactions(self, user_id, access_token, limit=500):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.get(
                f"{self.base_url}/users/{user_id}/transactions",
                headers=headers,
                params={"limit": limit}
            )
            if response.status_code == 200:
                return response.json()
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error fetching transactions: {str(e)}")
    
    def delete_user(self, user_id, access_token):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Accept": "application/json",
                "basiq-version": "3.0"
            }
            response = requests.delete(
                f"{self.base_url}/users/{user_id}",
                headers=headers
            )
            if response.status_code == 204:
                print(f"Successfully deleted Basiq user: {user_id}")
                return True
            else:
                print(f"Failed to delete Basiq user: {response.status_code} - {response.text}")
                return False
                
        except Exception as e:
            print(f"Error deleting Basiq user: {str(e)}")
            return False