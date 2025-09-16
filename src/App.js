import React, { useState, useRef, useEffect } from 'react';
import PersonalInfoForm from './components/PersonalInfoForm';
import EducationForm from './components/EducationForm';
import ExperienceForm from './components/ExperienceForm';
import SkillsForm from './components/SkillsForm';
import ProfilePictureForm from './components/ProfilePictureForm';

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import './App.css';

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableSection({ id, children }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: 'grab',
    marginBottom: '1rem',
    padding: '1rem',
    border: '1px solid #ccc',
    borderRadius: '4px',
    backgroundColor: 'var(--background-color)',
    color: 'var(--text-color)',
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

function App() {
  const [personalInfo, setPersonalInfo] = useState(() => {
    return JSON.parse(localStorage.getItem('personalInfo')) || {};
  });
  const [personalInfoValid, setPersonalInfoValid] = useState(false);

  const [education, setEducation] = useState(() => {
    return JSON.parse(localStorage.getItem('education')) || [];
  });

  const [experience, setExperience] = useState(() => {
    return JSON.parse(localStorage.getItem('experience')) || [];
  });

  const [skills, setSkills] = useState(() => {
    return JSON.parse(localStorage.getItem('skills')) || [];
  });

  const [profilePic, setProfilePic] = useState(() => {
    return localStorage.getItem('profilePic') || null;
  });

  // Summary and declaration states with localStorage persistence
  const [summary, setSummary] = useState(() => {
    return localStorage.getItem('summary') || '';
  });
  const [declaration, setDeclaration] = useState(() => {
    return localStorage.getItem('declaration') || '';
  });

  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [sectionOrder, setSectionOrder] = useState(['education', 'experience', 'skills']);

  const resumeRef = useRef();
  const sensors = useSensors(useSensor(PointerSensor));

  // Persist all relevant states in localStorage
  useEffect(() => {
    localStorage.setItem('personalInfo', JSON.stringify(personalInfo));
  }, [personalInfo]);

  useEffect(() => {
    localStorage.setItem('education', JSON.stringify(education));
  }, [education]);

  useEffect(() => {
    localStorage.setItem('experience', JSON.stringify(experience));
  }, [experience]);

  useEffect(() => {
    localStorage.setItem('skills', JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem('profilePic', profilePic);
  }, [profilePic]);

  useEffect(() => {
    localStorage.setItem('summary', summary);
  }, [summary]);

  useEffect(() => {
    localStorage.setItem('declaration', declaration);
  }, [declaration]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleDownload = () => {
    const input = resumeRef.current;
    html2canvas(input, { scale: 2 }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('resume.pdf');
    });
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setSectionOrder((items) => {
        const oldIndex = items.indexOf(active.id);
        const newIndex = items.indexOf(over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className="App" style={{ display: 'flex', gap: '2rem', padding: '1rem' }}>
      <div style={{ flex: 1 }}>
        <button onClick={toggleTheme} style={{ marginBottom: '1rem' }}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>

        <ProfilePictureForm onChange={setProfilePic} />
        <PersonalInfoForm
          onChange={(data, isValid) => {
            setPersonalInfo(data);
            setPersonalInfoValid(isValid);
          }}
          initialData={personalInfo}
        />
        <EducationForm onChange={setEducation} initialData={education} />
        <ExperienceForm onChange={setExperience} initialData={experience} />
        <SkillsForm onChange={setSkills} initialData={skills} />

        {/* Professional Summary */}
        <div style={{ marginTop: '1rem' }}>
          <label htmlFor="summary"><strong>Professional Summary</strong></label>
          <textarea
            id="summary"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            rows={4}
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
            placeholder="Write a brief professional summary..."
          />
        </div>

        {/* Declaration */}
        <div style={{ marginTop: '1rem' }}>
          <label htmlFor="declaration"><strong>Declaration</strong></label>
          <textarea
            id="declaration"
            value={declaration}
            onChange={(e) => setDeclaration(e.target.value)}
            rows={3}
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
            placeholder="Type your declaration text here..."
          />
        </div>

        <button
          onClick={handleDownload}
          disabled={!personalInfoValid}
          style={{ marginTop: '1rem' }}
        >
          Download Resume PDF
        </button>
      </div>

      <div
        ref={resumeRef}
        style={{
          border: '1px solid #ccc',
          padding: '1rem',
          flex: 1,
          backgroundColor: 'var(--background-color)',
          color: 'var(--text-color)',
          overflowY: 'auto',
          maxHeight: '90vh',
        }}
      >
        <h2>Resume Preview</h2>

        {profilePic && (
          <img
            src={profilePic}
            alt="Profile"
            style={{ width: '150px', height: '150px', borderRadius: '70%', marginBottom: '2rem' }}
          />
        )}

        <p><strong>Name:</strong> {personalInfo.fullName}</p>
        <p><strong>Email:</strong> {personalInfo.email}</p>
        <p><strong>Phone:</strong> {personalInfo.phone}</p>

        {/* Professional Summary */}
        {summary && (
          <>
            <h3>Professional Summary</h3>
            <p>{summary}</p>
          </>
        )}

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={sectionOrder} strategy={verticalListSortingStrategy}>
            {sectionOrder.map((section) => {
              switch (section) {
                case 'education':
                  return (
                    <SortableSection key="education" id="education">
                      <h3>Education</h3>
                      {education.length === 0 ? (
                        <p>No education added yet.</p>
                      ) : (
                        education.map((edu, i) => (
                          <div key={i} style={{ marginBottom: '1rem' }}>
                            <p><strong>School:</strong> {edu.school}</p>
                            <p><strong>Degree:</strong> {edu.degree}</p>
                            <p><strong>Year:</strong> {edu.year}</p>
                          </div>
                        ))
                      )}
                    </SortableSection>
                  );
                case 'experience':
                  return (
                    <SortableSection key="experience" id="experience">
                      <h3>Work Experience</h3>
                      {experience.length === 0 ? (
                        <p>No work experience added yet.</p>
                      ) : (
                        experience.map((exp, i) => (
                          <div key={i} style={{ marginBottom: '1rem' }}>
                            <p><strong>Company:</strong> {exp.company}</p>
                            <p><strong>Role:</strong> {exp.role}</p>
                            <p><strong>Duration:</strong> {exp.startDate} - {exp.endDate || 'Present'}</p>
                            <p><strong>Description:</strong> {exp.description}</p>
                          </div>
                        ))
                      )}
                    </SortableSection>
                  );
                case 'skills':
                  return (
                    <SortableSection key="skills" id="skills">
                      <h3>Skills</h3>
                      {skills.length === 0 ? (
                        <p>No skills added yet.</p>
                      ) : (
                        <ul>
                          {skills.map((skill, i) => (
                            <li key={i}>{skill}</li>
                          ))}
                        </ul>
                      )}
                    </SortableSection>
                  );
                default:
                  return null;
              }
            })}
          </SortableContext>
        </DndContext>

        {/* Declaration */}
        {declaration && (
          <>
            <h3>Declaration</h3>
            <p>{declaration}</p>
          </>
        )}
      </div>
    </div>
  )
};

export default App;