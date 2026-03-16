import { useState } from "react";
import FormContainer from "./Components/FormContainer";;
import CVPreview from "./Components/CVPreview"

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [education, setEducation] = useState([]);

  const [experience, setExperience] = useState([]);

  return (
    <div className="app">
      <FormContainer
        generalInfo={generalInfo}
        setGeneralInfo={setGeneralInfo}
        education={education}
        setEducation={setEducation}
        experience={experience}
        setExperience={setExperience}
      />

      <CVPreview
        generalInfo={generalInfo}
        education={education}
        experience={experience}
      />
    </div>
  );
}

export default App;