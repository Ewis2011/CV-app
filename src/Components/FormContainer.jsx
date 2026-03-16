import GeneralInfo from "./GeneralInfo";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";

function FormContainer({
  generalInfo,
  setGeneralInfo,
  education,
  setEducation,
  experience,
  setExperience
}) {
  return (
    <div className="forms">

      <GeneralInfo
        generalInfo={generalInfo}
        setGeneralInfo={setGeneralInfo}
      />

      <EducationForm
        education={education}
        setEducation={setEducation}
      />

      <ExperienceForm
        experience={experience}
        setExperience={setExperience}
      />

    </div>
  );
}

export default FormContainer;