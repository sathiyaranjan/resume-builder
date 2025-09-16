import React, { useState } from 'react';

function SkillsForm({ onChange }) {
  const [skills, setSkills] = useState(['']);

  function handleChange(index, e) {
    const list = [...skills];
    list[index] = e.target.value;
    setSkills(list);
    onChange(list);
  }

  function handleAdd() {
    setSkills([...skills, '']);
  }

  function handleRemove(index) {
    const list = skills.filter((_, i) => i !== index);
    setSkills(list);
    onChange(list);
  }

  return (
    <div>
      <h2>Skills</h2>
      {skills.map((skill, index) => (
        <div key={index} style={{ marginBottom: '0.5rem' }}>
          <input
            type="text"
            value={skill}
            onChange={e => handleChange(index, e)}
            placeholder="Enter a skill"
            style={{ width: '80%' }}
          />
          {skills.length > 1 && (
            <button type="button" onClick={() => handleRemove(index)} style={{ marginLeft: '0.5rem' }}>
              Remove
            </button>
          )}
        </div>
      ))}
      <button type="button" onClick={handleAdd}>Add Skill</button>
    </div>
  );
}

export default SkillsForm;
