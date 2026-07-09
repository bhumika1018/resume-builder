function ProjectsForm({ project, setProject }) {
  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        Projects
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          name="title"
          placeholder="Project Title"
          value={project.title}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="tech"
          placeholder="Technologies Used"
          value={project.tech}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          name="description"
          rows="4"
          placeholder="Project Description"
          value={project.description}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

      </div>
    </div>
  );
}

export default ProjectsForm;