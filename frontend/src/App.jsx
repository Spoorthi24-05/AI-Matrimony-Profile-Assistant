
import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    education: "",
    profession: "",
    hobbies: "",
    family_details: "",
  });

  const [generatedProfile, setGeneratedProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setGeneratedProfile(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/generate-profile",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      setGeneratedProfile(result.generated_profile);
    } catch (err) {
      setError(
        err.message.includes("503")
          ? "Our AI service is temporarily busy. Please try again later."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };
  const handleCopy = () => {
  const profileText = Object.entries(generatedProfile)
    .map(([heading, content]) => `${heading.replace("_", " ").toUpperCase()}\n${content}`)
    .join("\n\n");

  navigator.clipboard.writeText(profileText);
  alert("Profile copied successfully!");
};

  return (
    <div className="app">
      <header>
        <h1>AI Matrimony Profile Assistant</h1>
        <p>Create a meaningful matrimonial profile with AI</p>
      </header>

      <main>
        <form onSubmit={handleSubmit}>
          <h2>Your Profile Details</h2>

          <label>Full Name</label>
          <input name="name" value={formData.name}
            onChange={handleChange} placeholder="Enter your name" required />

          <label>Education</label>
          <input name="education" value={formData.education}
            onChange={handleChange} placeholder="Enter your education" required />

          <label>Profession</label>
          <input name="profession" value={formData.profession}
            onChange={handleChange} placeholder="Enter your profession" required />

          <label>Hobbies</label>
          <input name="hobbies" value={formData.hobbies}
            onChange={handleChange} placeholder="Enter your hobbies" required />

          <label>Family Details</label>
          <textarea name="family_details" value={formData.family_details}
            onChange={handleChange} placeholder="Tell us about your family" />

          <button type="submit" disabled={loading}>
            {loading ? "Generating..." : "Generate My Profile"}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        {generatedProfile && (
          <section className="result">
            <h2>Your AI-Generated Profile</h2>
            <button type="button" onClick={handleCopy}>
  Copy Profile
</button>

            <h3>{generatedProfile.headline}</h3>

            <h4>Introduction</h4>
            <p>{generatedProfile.introduction}</p>

            <h4>Education & Career</h4>
            <p>{generatedProfile.education_career}</p>

            <h4>Family Background</h4>
            <p>{generatedProfile.family_background}</p>

            <h4>Interests & Hobbies</h4>
            <p>{generatedProfile.interests}</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
