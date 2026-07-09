function ResumePreview({
  personal,
  education,
  skills,
  project,
  experience,
}) {
  return (
    <div
      id="resume"
      className="bg-white shadow-xl rounded-xl p-8 min-h-[1000px]"
    >
      {/* Header */}
      <div className="text-center border-b-2 border-gray-300 pb-4">

        {personal.photo && (
          <img
            src={personal.photo}
            alt="Profile"
            className="w-28 h-28 rounded-full mx-auto mb-4 object-cover border-4 border-blue-500"
          />
        )}

        <h1 className="text-4xl font-bold text-gray-800">
          {personal.name || "Your Name"}
        </h1>

        <p className="text-gray-600 mt-2">
          {personal.email || "Email"} | {personal.phone || "Phone"}
        </p>

        <p className="text-gray-600">
          {personal.address || "Address"}
        </p>

      </div>

      {/* Education */}
      <div className="mt-8">
        <h2 className="text-xl font-bold border-b pb-2 text-blue-700">
          Education
        </h2>

        <div className="mt-3">
          <h3 className="font-semibold text-lg">
            {education.college || "College Name"}
          </h3>

          <p>{education.degree || "Degree"}</p>

          <p>CGPA: {education.cgpa || "-"}</p>

          <p>Passing Year: {education.year || "-"}</p>
        </div>
      </div>

      {/* Skills */}
      <div className="mt-8">
        <h2 className="text-xl font-bold border-b pb-2 text-blue-700">
          Skills
        </h2>

        <p className="mt-3">
          {skills || "Your skills will appear here"}
        </p>
      </div>

      {/* Projects */}
      <div className="mt-8">
        <h2 className="text-xl font-bold border-b pb-2 text-blue-700">
          Projects
        </h2>

        <div className="mt-3">
          <h3 className="font-semibold text-lg">
            {project.title || "Project Title"}
          </h3>

          <p>
            <strong>Technologies:</strong>{" "}
            {project.tech || "Technologies Used"}
          </p>

          <p>
            {project.description ||
              "Project description will appear here."}
          </p>
        </div>
      </div>

      {/* Experience */}
      <div className="mt-8">
        <h2 className="text-xl font-bold border-b pb-2 text-blue-700">
          Experience
        </h2>

        <div className="mt-3">
          <h3 className="font-semibold text-lg">
            {experience.company || "Company Name"}
          </h3>

          <p>{experience.role || "Job Role"}</p>

          <p>{experience.duration || "Duration"}</p>

          <p>
            {experience.description ||
              "Experience description will appear here."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResumePreview;