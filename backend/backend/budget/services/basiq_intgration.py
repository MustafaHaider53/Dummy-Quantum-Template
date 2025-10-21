import requests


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

    def create_auth_link(self, user_id, mobile_number, access_token):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.post(
                f"{self.base_url}/users/{user_id}/auth_link",
                headers=headers,
                json={"mobile": mobile_number},
            )
            if response.status_code == 201:
                return response.json()
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error creating auth link: {str(e)}")

    def get_transactions(self, user_id, access_token):
        try:
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            }
            response = requests.get(
                f"{self.base_url}/users/{user_id}/transactions", headers=headers
            )
            if response.status_code == 200:
                return response.json()
            else:
                response.raise_for_status()
        except Exception as e:
            raise Exception(f"Error fetching transactions: {str(e)}")
