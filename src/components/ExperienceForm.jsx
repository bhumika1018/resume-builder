function ExperienceForm({ experiences, setExperiences }) {

  const handleChange = (index, e) => {
    const updated = [...experiences];
    updated[index][e.target.name] = e.target.value;
    setExperiences(updated);
  };

  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        company: "",
        role: "",
        duration: "",
        description: "",
      },
    ]);
  };

  const removeExperience = (index) => {
    const updated = [...experiences];
    updated.splice(index, 1);
    setExperiences(updated);
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        Experience
      </h2>

      {experiences.map((experience, index) => (
        <div
          key={index}
          className="border rounded-lg p-4 mb-5"
        >
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={experience.company}
            onChange={(e) => handleChange(index, e)}
            className="w-full border p-3 rounded-lg mb-3"
          />

          <input
            type="text"
            name="role"
            placeholder="Job Role"
            value={experience.role}
            onChange={(e) => handleChange(index, e)}
            className="w-full border p-3 rounded-lg mb-3"
          />

          <input
            type="text"
            name="duration"
            placeholder="Duration"
            value={experience.duration}
            onChange={(e) => handleChange(index, e)}
            className="w-full border p-3 rounded-lg mb-3"
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Describe your work..."
            value={experience.description}
            onChange={(e) => handleChange(index, e)}
            className="w-full border p-3 rounded-lg"
          />

          {experiences.length > 1 && (
            <button
              onClick={() => removeExperience(index)}
              className="mt-3 bg-red-500 text-white px-4 py-2 rounded"
            >
              Remove Experience
            </button>
          )}
        </div>
      ))}

      <button
        onClick={addExperience}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        + Add Experience
      </button>
    </div>
  );
}

export default ExperienceForm;