import { useState } from "react";

function EducationForm({ education, setEducation }) {
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";

    if (name === "college" && value.trim() === "") {
      error = "College name is required";
    }

    if (name === "degree" && value.trim() === "") {
      error = "Degree is required";
    }

    if (
      name === "cgpa" &&
      value &&
      (isNaN(value) || Number(value) < 0 || Number(value) > 10)
    ) {
      error = "CGPA must be between 0 and 10";
    }

    if (
      name === "year" &&
      value &&
      !/^\d{4}$/.test(value)
    ) {
      error = "Enter a valid year";
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEducation({
      ...education,
      [name]: value,
    });

    validateField(name, value);
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        Education
      </h2>

      <div className="space-y-4">

        <div>
          <input
            type="text"
            name="college"
            placeholder="College Name"
            value={education.college}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
          {errors.college && (
            <p className="text-red-500 text-sm mt-1">{errors.college}</p>
          )}
        </div>

        <div>
          <input
            type="text"
            name="degree"
            placeholder="Degree"
            value={education.degree}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
          {errors.degree && (
            <p className="text-red-500 text-sm mt-1">{errors.degree}</p>
          )}
        </div>

        <div>
          <input
            type="text"
            name="cgpa"
            placeholder="CGPA"
            value={education.cgpa}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
          {errors.cgpa && (
            <p className="text-red-500 text-sm mt-1">{errors.cgpa}</p>
          )}
        </div>

        <div>
          <input
            type="text"
            name="year"
            placeholder="Passing Year"
            value={education.year}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
          {errors.year && (
            <p className="text-red-500 text-sm mt-1">{errors.year}</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default EducationForm;