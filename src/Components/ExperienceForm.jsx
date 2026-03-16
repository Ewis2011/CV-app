import { useState } from "react";

function ExperienceForm({ experience, setExperience }) {

  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");

  function addExperience() {

    const newExperience = {
      company,
      position
    };

    setExperience([...experience, newExperience]);

    setCompany("");
    setPosition("");
  }

  return (
    <div className="form-section">

      <h2>Experience</h2>

      <input
        type="text"
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        type="text"
        placeholder="Position"
        value={position}
        onChange={(e) => setPosition(e.target.value)}
      />

      <button onClick={addExperience}>
        Add Experience
      </button>

    </div>
  );
}

export default ExperienceForm;