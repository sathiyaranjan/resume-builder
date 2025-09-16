import React, { useState } from 'react';

function EducationForm({ onChange }) {
  const [educationList, setEducationList] = useState([
    { school: '', degree: '', year: '' }
  ]);

  function handleChange(index, e) {
    const { name, value } = e.target;
    const list = [...educationList];
    list[index][name] = value;
    setEducationList(list);
    onChange(list);
  }

  function handleAdd() {
    setEducationList([...educationList, { school: '', degree: '', year: '' }]);
  }

  function handleRemove(index) {
    const list = educationList.filter((_, i) => i !== index);
    setEducationList(list);
    onChange(list);
  }

  return (
    <div>
      <h2>Education</h2>
      {educationList.map((edu, index) => (
        <div key={index} style={{ marginBottom: '1rem', borderBottom: '1px solid #ccc', paddingBottom: '1rem' }}>
          <label>
            School:<br />
            <input
              name="school"
              value={edu.school}
              onChange={e => handleChange(index, e)}
            />
          </label><br />
          <label>
            Degree:<br />
            <input
              name="degree"
              value={edu.degree}
              onChange={e => handleChange(index, e)}
            />
          </label><br />
          <label>
            Year:<br />
            <input
              name="year"
              value={edu.year}
              onChange={e => handleChange(index, e)}
            />
          </label><br />
          {educationList.length > 1 && (
            <button type="button" onClick={() => handleRemove(index)}>Remove</button>
          )}
        </div>
      ))}

      <button type="button" onClick={handleAdd}>Add Education</button>
    </div>
  );
}

export default EducationForm;
