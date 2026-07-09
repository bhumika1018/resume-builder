function SkillsForm({ skills, setSkills }) {
  const handleChange = (e) => {
    setSkills(e.target.value);
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        Skills
      </h2>

      <textarea
        rows="5"
        placeholder="Example: Java, Python, React, MySQL, HTML, CSS"
        value={skills}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg"
      />
    </div>
  );
}

export default SkillsForm;