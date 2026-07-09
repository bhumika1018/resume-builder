function PersonalForm({ personal, setPersonal }) {
  const handleChange = (e) => {
    setPersonal({
      ...personal,
      [e.target.name]: e.target.value,
    });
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

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={personal.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={personal.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={personal.phone}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          name="address"
          placeholder="Address"
          value={personal.address}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

      </div>
    </div>
  );
}

export default PersonalForm;