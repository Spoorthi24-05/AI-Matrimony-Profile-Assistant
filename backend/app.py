
import os
import json
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai

load_dotenv()

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return jsonify({
        "message": "AI Matrimony Profile Assistant Backend is running!"
    })


@app.route("/api/generate-profile", methods=["POST"])
def generate_profile():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "Please provide profile details."}), 400

        required_fields = ["name", "education", "profession", "hobbies"]

        for field in required_fields:
            if not data.get(field):
                return jsonify({
                    "error": f"{field.capitalize()} is required."
                }), 400

        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            return jsonify({"error": "Gemini API key not found."}), 500

        client = genai.Client(api_key=api_key)

        prompt = f"""
        You are an expert matrimonial profile writer.

        Create a personalized and respectful matrimonial profile
        using only the information provided below.

        Profile Details:
        Name: {data['name']}
        Education: {data['education']}
        Profession: {data['profession']}
        Hobbies: {data['hobbies']}
        Family Details: {data.get('family_details', 'Not provided')}

        Return ONLY valid JSON in this exact structure:

        {{
            "headline": "A short attractive profile headline",
            "introduction": "A warm personal introduction",
            "education_career": "Education and career summary",
            "family_background": "Family introduction",
            "interests": "Interests and hobbies"
        }}

        Rules:
        - Use simple, natural English.
        - Be respectful and genuine.
        - Do not invent personal details.
        - Do not make exaggerated claims.
        """

        response = client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt
        )

        generated_text = response.text.strip()
        generated_text = generated_text.replace("```json", "").replace("```", "").strip()

        profile = json.loads(generated_text)

        return jsonify({
            "success": True,
            "generated_profile": profile
        })

    except json.JSONDecodeError:
        return jsonify({
            "error": "AI returned an invalid response. Please try again."
        }), 500

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
