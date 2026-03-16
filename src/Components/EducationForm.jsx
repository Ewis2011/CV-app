import { useState } from "react";

function EducationForm({ education, setEducation }) {

  const [school, setSchool] = useState("");
  const [degree, setDegree] = useState("");

  function addEducation() {

    const newEducation = {
      school,
      degree
    };

    setEducation([...education, newEducation]);

    setSchool("");
    setDegree("");
  }

  return (
    <div className="form-section">

      <h2>Education</h2>

      <input
        type="text"
        placeholder="School"
        value={school}
        onChange={(e) => setSchool(e.target.value)}
      />

      <input
        type="text"
        placeholder="Degree"
        value={degree}
        onChange={(e) => setDegree(e.target.value)}
      />

      <button onClick={addEducation}>
        Add Education
      </button>

    </div>
  );
}

export default EducationForm;