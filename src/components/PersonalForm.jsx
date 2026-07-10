import { useState } from "react";

function PersonalForm({ personal, setPersonal }) {
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";

    if (name === "name" && value.trim() === "") {
      error = "Name is required";
    }

    if (
      name === "email" &&
      value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      error = "Enter a valid email";
    }

    if (
      name === "phone" &&
      value &&
      !/^[0-9]{10}$/.test(value)
    ) {
      error = "Phone number must be 10 digits";
    }

    if (name === "address" && value.trim() === "") {
      error = "Address is required";
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPersonal({
      ...personal,
      [name]: value,
    });

    validateField(name, value);
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setPersonal({
        ...personal,
        photo: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-5 text-blue-600">
        Personal Details
      </h2>

      <div className="space-y-4">

        <input
          type="file"
          accept="image/*"
          onChange={handlePhoto}
          className="w-full border p-3 rounded-lg"
        />

        <div>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={personal.name}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={personal.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={personal.phone}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
          )}
        </div>

        <div>
          <textarea
            name="address"
            placeholder="Address"
            value={personal.address}
            onChange={handleChange}
            onBlur={(e) => validateField(e.target.name, e.target.value)}
            className="w-full border p-3 rounded-lg"
          />
          {errors.address && (
            <p className="text-red-500 text-sm mt-1">{errors.address}</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default PersonalForm;