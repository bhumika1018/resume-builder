import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function ResumePreview({
  personal,
  education,
  skills,
  projects,
  experiences,
}) {
  return (
    <div
      id="resume"
      className="bg-white shadow-xl rounded-xl p-4"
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

        <h1 className="text-3xl font-bold text-gray-800">
          {personal.name
            ? personal.name.toUpperCase()
            : "YOUR NAME"}
        </h1>

        <div className="mt-4 space-y-2 text-gray-700">

  <div className="flex items-center justify-center gap-2">
    <FaEnvelope className="text-blue-600" />
    <span>{personal.email || "Email Address"}</span>
  </div>

  <div className="flex items-center justify-center gap-2">
    <FaPhone className="text-blue-600" />
    <span>{personal.phone || "Phone Number"}</span>
  </div>

  <div className="flex items-center justify-center gap-2">
    <FaMapMarkerAlt className="text-blue-600" />
    <span>{personal.address || "Address"}</span>
  </div>

</div>
      </div>

      {/* Education */}
      <section className="mt-8">
        <h2 className="text-lg font-bold border-b pb-1 text-blue-700">
          Education
        </h2>

        <div className="mt-2">
          <h3 className="font-semibold text-base">
            {education.college || "College Name"}
          </h3>

          <p>{education.degree || "Degree"}</p>
          <p>CGPA: {education.cgpa || "-"}</p>
          <p>Passing Year: {education.year || "-"}</p>
        </div>
      </section>

      {/* Skills */}
      <section className="mt-8">
        <h2 className="text-lg font-bold border-b pb-1 text-blue-700">
          Skills
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {skills
             ? skills.split(",").map((skill, index) => (
               <span
                key={index}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
             >
               {skill.trim()}
              </span>
           ))
         : (
           <span className="text-gray-500">
             Your skills will appear here
           </span>
      )}
      </div>
      </section>

      {/* Projects */}
    <section className="mt-8">
  <h2 className="text-lg font-bold border-b pb-1 text-blue-700">
    Projects
  </h2>

  {projects.map((project, index) => (
    <div key={index} className="mt-2">
      <h3 className="font-semibold text-base">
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
  ))}
</section>

      {/* Experience */}
<section className="mt-8">
  <h2 className="text-lg font-bold border-b pb-1 text-blue-700">
    Experience
  </h2>

  {experiences.map((experience, index) => (
    <div key={index} className="mt-4">
      <h3 className="font-semibold text-base">
        {experience.company || "Company Name"}
      </h3>

      <p>{experience.role || "Job Role"}</p>

      <p>{experience.duration || "Duration"}</p>

      <p>
        {experience.description ||
          "Experience description will appear here."}
      </p>
    </div>
  ))}
</section>
    </div>
  );
}

export default ResumePreview;