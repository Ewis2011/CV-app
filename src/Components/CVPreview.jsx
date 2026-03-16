function CVPreview({ generalInfo, education, experience }) {

  return (
    <div className="cv-preview">

      <h1>{generalInfo.name}</h1>
      <p>{generalInfo.email}</p>
      <p>{generalInfo.phone}</p>

      <h2>Education</h2>

      {education.map((edu, index) => (
        <div key={index}>
          <p>{edu.school}</p>
          <p>{edu.degree}</p>
        </div>
      ))}

      <h2>Experience</h2>

      {experience.map((exp, index) => (
        <div key={index}>
          <p>{exp.company}</p>
          <p>{exp.position}</p>
        </div>
      ))}

    </div>
  );
}

export default CVPreview;