import React, { useState, useEffect } from 'react';

function ProfilePictureForm({ onChange }) {
  const [image, setImage] = useState(null);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      const imgUrl = URL.createObjectURL(file);
      setImage(imgUrl);
      onChange(imgUrl);
    }
  }

  return (
    <div>
      <h2>Profile Picture</h2>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {image && <img src={image} alt="Profile" style={{ width: '150px',height:'150px', marginTop: '2rem', borderRadius: '70%' }} />}
    </div>
  );
}

export default ProfilePictureForm;
