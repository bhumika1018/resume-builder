function ProfilePhoto({ photo, setPhoto }) {
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setPhoto(reader.result);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-6">
      <h2 className="text-xl font-bold mb-4">Profile Photo</h2>

      <input
        type="file"
        accept="image/*"
        onChange={handlePhotoChange}
      />

      {photo && (
        <img
          src={photo}
          alt="Profile"
          className="w-20 h-20 rounded-full object-cover mt-4 border"
        />
      )}
    </div>
  );
}

export default ProfilePhoto;