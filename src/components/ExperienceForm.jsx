import React, { useState } from 'react';

function ExperienceForm({ onChange }) {
  const [experienceList, setExperienceList] = useState([
    { company: '', role: '', startDate: '', endDate: '', description: '' }
  ]);

  function handleChange(index, e) {
    const { name, value } = e.target;
    const list = [...experienceList];
    list[index][name] = value;
    setExperienceList(list);
    onChange(list);
  }

  function handleAdd() {
    setExperienceList([...experienceList, { company: '', role: '', startDate: '', endDate: '', description: '' }]);
  }

  function handleRemove(index) {
    const list = experienceList.filter((_, i) => i !== index);
    setExperienceList(list);
    onChange(list);
  }

  return (
    <div>
      <h2>Work Experience</h2>
      {experienceList.map((exp, index) => (
        <div key={index} style={{ marginBottom: '1rem', borderBottom: '1px solid #ccc', paddingBottom: '1rem' }}>
          <label>
            Company:<br />
            <input
              name="company"
              value={exp.company}
              onChange={e => handleChange(index, e)}
            />
          </label><br />
          <label>
            Role:<br />
            <input
              name="role"
              value={exp.role}
              onChange={e => handleChange(index, e)}
            />
          </label><br />
          <label>
            Start Date:<br />
            <input
              type="month"
              name="startDate"
              value={exp.startDate}
              onChange={e => handleChange(index, e)}
            />
          </label><br />
          <label>
            End Date:<br />
            <input
              type="month"
              name="endDate"
              value={exp.endDate}
              onChange={e => handleChange(index, e)}
            />
          </label><br />
          <label>
            Description:<br />
            <textarea
              name="description"
              value={exp.description}
              onChange={e => handleChange(index, e)}
              rows={3}
            />
          </label><br />
          {experienceList.length > 1 && (
            <button type="button" onClick={() => handleRemove(index)}>Remove</button>
          )}
        </div>
      ))}

      <button type="button" onClick={handleAdd}>Add Work Experience</button>
    </div>
  );
}

export default ExperienceForm;
