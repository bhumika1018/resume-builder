import { useState, useEffect } from "react";
import Header from "../components/Header";
import PersonalForm from "../components/PersonalForm";
import EducationForm from "../components/EducationForm";
import SkillsForm from "../components/SkillsForm";
import ProjectsForm from "../components/ProjectsForm";
import ExperienceForm from "../components/ExperienceForm";
import ResumePreview from "../components/ResumePreview";
import DownloadButton from "../components/DownloadButton";

function Home() {

  const [personal, setPersonal] = useState(() => {
    return JSON.parse(localStorage.getItem("personal")) || {
      name: "",
      email: "",
      phone: "",
      address: "",
      photo: "",
 };
 });

  const [education, setEducation] = useState(() => {
    return JSON.parse(localStorage.getItem("education")) || {
      college: "",
      degree: "",
      cgpa: "",
      year: "",
    };
  });

  const [skills, setSkills] = useState(() => {
    return localStorage.getItem("skills") || "";
  });

  const [projects, setProjects] = useState(() => {
  return (
    JSON.parse(localStorage.getItem("projects")) || [
      {
        title: "",
        tech: "",
        description: "",
      },
    ]
  );
});

 const [experiences, setExperiences] = useState(() => {
  return (
    JSON.parse(localStorage.getItem("experiences")) || [
      {
        company: "",
        role: "",
        duration: "",
        description: "",
      },
    ]
  );
});
useEffect(() => {
  localStorage.setItem("personal", JSON.stringify(personal));
}, [personal]);

useEffect(() => {
  localStorage.setItem("education", JSON.stringify(education));
}, [education]);

useEffect(() => {
  localStorage.setItem("skills", skills);
}, [skills]);

useEffect(() => {
  localStorage.setItem("projects", JSON.stringify(projects));
}, [projects]);

useEffect(() => {
  localStorage.setItem("experiences", JSON.stringify(experiences));
}, [experiences]);

const clearResume = () => {
  if (window.confirm("Are you sure you want to clear all resume data?")) {
    localStorage.removeItem("personal");
    localStorage.removeItem("education");
    localStorage.removeItem("skills");
    localStorage.removeItem("projects");
    localStorage.removeItem("experiences");

    window.location.reload();
  }
};

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <div className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Left Side */}
          <div>

            <PersonalForm
              personal={personal}
              setPersonal={setPersonal}
            />

            <EducationForm
              education={education}
              setEducation={setEducation}
            />

            <SkillsForm
              skills={skills}
              setSkills={setSkills}
            />

            <ProjectsForm
              projects={projects}
              setProjects={setProjects}
            />

            <ExperienceForm
              experiences={experiences}
              setExperiences={setExperiences}
            />

          </div>

          {/* Right Side */}
          <div>

            <div className="mb-4 flex justify-end gap-3">
  <button
    onClick={clearResume}
    className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
  >
    Clear Resume
  </button>

  <DownloadButton />
</div>

            <ResumePreview
              personal={personal}
              education={education}
              skills={skills}
              projects={projects}
              experiences={experiences}
            />

          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;