function EducationForm({ education, setEducation }) {
  const handleChange = (e) => {
    setEducation({
      ...education,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        Education
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          name="college"
          placeholder="College Name"
          value={education.college}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="degree"
          placeholder="Degree"
          value={education.degree}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="cgpa"
          placeholder="CGPA"
          value={education.cgpa}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="year"
          placeholder="Passing Year"
          value={education.year}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

      </div>
    </div>
  );
}

export default EducationForm;