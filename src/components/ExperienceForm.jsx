function ExperienceForm({ experience, setExperience }) {
  const handleChange = (e) => {
    setExperience({
      ...experience,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        Experience
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={experience.company}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="role"
          placeholder="Job Role"
          value={experience.role}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="duration"
          placeholder="Duration (e.g. Jan 2025 - Present)"
          value={experience.duration}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          name="description"
          rows="4"
          placeholder="Describe your work..."
          value={experience.description}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

      </div>
    </div>
  );
}

export default ExperienceForm;