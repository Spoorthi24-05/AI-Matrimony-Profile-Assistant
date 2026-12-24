
import requests

url = "http://127.0.0.1:5000/api/generate-profile"

profile_data = {
    "name": "Ananya",
    "education": "Bachelor of Engineering in Computer Science",
    "profession": "Software Engineer",
    "hobbies": "Reading, travelling and music",
    "family_details": "Belongs to a supportive and well-educated family"
}

response = requests.post(url, json=profile_data)

print(response.status_code)
print(response.json())
