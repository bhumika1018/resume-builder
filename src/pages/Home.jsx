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

  const [project, setProject] = useState(() => {
   return JSON.parse(localStorage.getItem("project")) || {
    title: "",
    tech: "",
    description: "",
   };
  });

 const [experience, setExperience] = useState(() => {
  return JSON.parse(localStorage.getItem("experience")) || {
    company: "",
    role: "",
    duration: "",
    description: "",
  };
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
  localStorage.setItem("project", JSON.stringify(project));
}, [project]);

useEffect(() => {
  localStorage.setItem("experience", JSON.stringify(experience));
}, [experience]);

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
              project={project}
              setProject={setProject}
            />

            <ExperienceForm
              experience={experience}
              setExperience={setExperience}
            />

          </div>

          {/* Right Side */}
          <div>

            <div className="mb-4 flex justify-end">
              <DownloadButton />
            </div>

            <ResumePreview
              personal={personal}
              education={education}
              skills={skills}
              project={project}
              experience={experience}
            />

          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;