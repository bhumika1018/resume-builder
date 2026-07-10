function ProjectsForm({ projects, setProjects }) {

  const handleChange = (index, e) => {
    const updated = [...projects];
    updated[index][e.target.name] = e.target.value;
    setProjects(updated);
  };

  const addProject = () => {
    setProjects([
      ...projects,
      {
        title: "",
        tech: "",
        description: "",
      },
    ]);
  };

  const removeProject = (index) => {
    const updated = [...projects];
    updated.splice(index, 1);
    setProjects(updated);
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        Projects
      </h2>

      {projects.map((project, index) => (
        <div
          key={index}
          className="border rounded-lg p-4 mb-5"
        >
          <input
            type="text"
            name="title"
            placeholder="Project Title"
            value={project.title}
            onChange={(e) => handleChange(index, e)}
            className="w-full border p-3 rounded-lg mb-3"
          />

          <input
            type="text"
            name="tech"
            placeholder="Technologies Used"
            value={project.tech}
            onChange={(e) => handleChange(index, e)}
            className="w-full border p-3 rounded-lg mb-3"
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Project Description"
            value={project.description}
            onChange={(e) => handleChange(index, e)}
            className="w-full border p-3 rounded-lg"
          />

          {projects.length > 1 && (
            <button
              onClick={() => removeProject(index)}
              className="mt-3 bg-red-500 text-white px-4 py-2 rounded"
            >
              Remove Project
            </button>
          )}
        </div>
      ))}

      <button
        onClick={addProject}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        + Add Project
      </button>
    </div>
  );
}

export default ProjectsForm;