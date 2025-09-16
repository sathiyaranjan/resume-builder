import React, { useState, useEffect } from 'react';

function PersonalInfoForm({ onChange }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    onChange(form, Object.keys(errors).length === 0);
  }, [form, errors, onChange]);

  function validate(fieldValues = form) {
    let temp = { ...errors };

    if ('fullName' in fieldValues)
      temp.fullName = fieldValues.fullName ? '' : 'Full Name is required.';

    if ('email' in fieldValues) {
      temp.email = fieldValues.email ? '' : 'Email is required.';
      if (fieldValues.email)
        temp.email = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fieldValues.email) ? '' : 'Email is not valid.';
    }

    if ('phone' in fieldValues) {
      temp.phone = fieldValues.phone ? '' : 'Phone is required.';
      if (fieldValues.phone)
        temp.phone = /^\+?[0-9]{7,15}$/.test(fieldValues.phone) ? '' : 'Phone number is not valid.';
    }

    setErrors({
      ...temp,
    });

    // Return true if no errors
    return Object.values(temp).every(x => x === '');
  }

  function handleChange(e) {
    const { name, value } = e.target;
    const newForm = { ...form, [name]: value };
    setForm(newForm);
    validate({ [name]: value });
  }

  return (
    <div>
      <h2>Personal Information</h2>

      <label>
        Full Name:<br />
        <input
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          onBlur={() => validate()}
        />
      </label>
      <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.fullName}</div>

      <label>
        Email:<br />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          onBlur={() => validate()}
        />
      </label>
      <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.email}</div>

      <label>
        Phone:<br />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          onBlur={() => validate()}
        />
      </label>
      <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.phone}</div>
    </div>
  );
}

export default PersonalInfoForm;
