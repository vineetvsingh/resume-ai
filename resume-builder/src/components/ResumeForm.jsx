import { useState } from "react"
import { ArrowUp, ArrowDown, Trash2, Plus, CirclePlay } from "lucide-react"
import LengthPicker from "./LengthPicker"
import { EMPTY_EDU, educationOf, withEducation } from "../generate"
import { randomExampleIndex, exampleAt } from "../examples"

function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span className="field-label">
        {label}
        {hint && <span className="field-hint"> ({hint})</span>}
      </span>
      {children}
    </label>
  )
}

export default function ResumeForm({ formData, setFormData, onGenerate, onClear, onDemo, loading, length, onLengthChange, lengthBusy, hasResume }) {
  // A made-up person for the placeholders, picked once per visit to the form
  const [exampleIndex] = useState(randomExampleIndex)
  const ex = exampleAt(exampleIndex)
  const handle = (field) => (e) => setFormData({ ...formData, [field]: e.target.value })

  const education = educationOf(formData)
  const setEducation = (next) => setFormData(withEducation(formData, next))
  const handleEdu = (i, field) => (e) => setEducation(education.map((entry, j) => (j === i ? { ...entry, [field]: e.target.value } : entry)))
  const moveEdu = (i, by) => {
    const next = [...education]
    ;[next[i], next[i + by]] = [next[i + by], next[i]]
    setEducation(next)
  }
  const removeEdu = (i) => setEducation(education.filter((_, j) => j !== i))
  const several = education.length > 1

  return (
    <div>
      <div className="demo-bar">
        <p className="demo-bar-text">Short on time? Fill the form with a sample person's details to see how it works.</p>
        <button type="button" onClick={onDemo} disabled={loading} className="btn btn-ghost btn-sm">
          <CirclePlay size={15} strokeWidth={2} />
          Fill in demo details
        </button>
      </div>

      <div className="form-section">
        <h2 className="form-section-title">About you</h2>
        <Field label="Full name" hint="required">
          <input className="input" placeholder={ex.name} onChange={handle('name')} value={formData.name} />
        </Field>
        <div className="field-row">
          <Field label="Email">
            <input className="input" type="email" placeholder={ex.email} onChange={handle('email')} value={formData.email} />
          </Field>
          <Field label="Phone">
            <input className="input" type="tel" placeholder={ex.phone} onChange={handle('phone')} value={formData.phone} />
          </Field>
        </div>
        <div className="field-row">
          <Field label="LinkedIn">
            <input className="input" placeholder={ex.linkedin} onChange={handle('linkedin')} value={formData.linkedin} />
          </Field>
          <Field label="GitHub">
            <input className="input" placeholder={ex.github} onChange={handle('github')} value={formData.github} />
          </Field>
        </div>
        <Field label="Website or portfolio">
          <input className="input" placeholder={ex.website} onChange={handle('website')} value={formData.website} />
        </Field>
      </div>

      <div className="form-section">
        <h2 className="form-section-title">Education</h2>
        {several && <p className="field-hint edu-note">Your resume lists these in this order, so put the most recent first.</p>}
        {education.map((edu, i) => {
          // Each qualification gets a different made-up example
          const eg = exampleAt(exampleIndex, i)
          return (
            <div key={i} className={several ? "edu-entry" : undefined} role={several ? "group" : undefined} aria-labelledby={several ? `edu-title-${i}` : undefined}>
              {several && (
                <div className="edu-entry-head">
                  <h3 id={`edu-title-${i}`} className="edu-entry-title">Qualification {i + 1}</h3>
                  <div className="edu-entry-tools">
                    <button type="button" className="icon-btn icon-btn-sm" onClick={() => moveEdu(i, -1)} disabled={i === 0} aria-label={`Move qualification ${i + 1} up`} title="Move up">
                      <ArrowUp size={15} strokeWidth={2} />
                    </button>
                    <button type="button" className="icon-btn icon-btn-sm" onClick={() => moveEdu(i, 1)} disabled={i === education.length - 1} aria-label={`Move qualification ${i + 1} down`} title="Move down">
                      <ArrowDown size={15} strokeWidth={2} />
                    </button>
                    <button type="button" className="icon-btn icon-btn-sm" onClick={() => removeEdu(i)} aria-label={`Remove qualification ${i + 1}`} title="Remove">
                      <Trash2 size={15} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              )}
              <div className="field-row">
                <Field label="College or university">
                  <input className="input" placeholder="College name" onChange={handleEdu(i, 'college')} value={edu.college} />
                </Field>
                <Field label="City">
                  <input className="input" placeholder={eg.collegeLocation} onChange={handleEdu(i, 'collegeLocation')} value={edu.collegeLocation} />
                </Field>
              </div>
              <Field label="Degree">
                <input className="input" placeholder={eg.degree} onChange={handleEdu(i, 'degree')} value={edu.degree} />
              </Field>
              <div className="field-row">
                <Field label="Years">
                  <input className="input" placeholder={eg.eduDates} onChange={handleEdu(i, 'eduDates')} value={edu.eduDates} />
                </Field>
                <Field label="CGPA or percentage">
                  <input className="input" placeholder={eg.cgpa} onChange={handleEdu(i, 'cgpa')} value={edu.cgpa} />
                </Field>
              </div>
              <Field label="Relevant coursework">
                <input className="input" placeholder={eg.coursework} onChange={handleEdu(i, 'coursework')} value={edu.coursework} />
              </Field>
            </div>
          )
        })}
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEducation([...education, { ...EMPTY_EDU }])}>
          <Plus size={15} strokeWidth={2.2} />
          Add another qualification
        </button>
        {!several && <p className="field-hint edu-add-hint">Add each degree you have or are studying for, such as a B.Tech, an M.Tech and a PhD.</p>}
      </div>

      <div className="form-section">
        <h2 className="form-section-title">Your work</h2>
        <Field label="Skills" hint="required">
          <textarea className="input" placeholder={ex.skills} onChange={handle('skills')} value={formData.skills} />
        </Field>
        <Field label="Projects">
          <textarea className="input" placeholder="What you built, the stack, what it achieved, and a link if you have one" onChange={handle('projects')} value={formData.projects} />
        </Field>
        <Field label="Experience and internships">
          <textarea className="input" placeholder="Role, company, city, dates, and what you did there" onChange={handle('experience')} value={formData.experience} />
        </Field>
        <Field label="Target role" hint="shown under your name">
          <input className="input" placeholder={ex.role} onChange={handle('role')} value={formData.role} />
        </Field>
      </div>

      <details className="form-section form-more" open={Boolean(formData.certifications || formData.achievements || formData.openSource)}>
        <summary className="form-section-title">Certifications, achievements and open source <span className="field-hint">(optional)</span></summary>
        <Field label="Certifications">
          <textarea className="input" placeholder={ex.certifications} onChange={handle('certifications')} value={formData.certifications} />
        </Field>
        <Field label="Achievements">
          <textarea className="input" placeholder={ex.achievements} onChange={handle('achievements')} value={formData.achievements} />
        </Field>
        <Field label="Open source contributions">
          <textarea className="input" placeholder="Repository, what your pull request did, the link, and whether it was merged" onChange={handle('openSource')} value={formData.openSource} />
        </Field>
      </details>

      <div className="form-section length-section">
        <h2 className="form-section-title">Length</h2>
        <LengthPicker value={length} onChange={onLengthChange} disabled={loading || lengthBusy} name="length-form" />
        {hasResume && (
          <p className="field-hint length-note">
            {lengthBusy ? "Rewriting your resume…" : "Changing this rewrites your resume to the new length, keeping every fact. You can undo it."}
          </p>
        )}
      </div>

      <div className="form-actions">
        <button onClick={onClear} disabled={loading} className="btn btn-ghost">
          Clear form
        </button>
        <button onClick={onGenerate} disabled={loading} className="btn btn-primary">
          {loading ? "Generating…" : "Generate resume"}
        </button>
      </div>
    </div>
  )
}
