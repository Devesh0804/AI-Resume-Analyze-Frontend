import React, { useState } from 'react'
import '../Style/interview.scss'
import { useInteview } from '../Hooks/useInterview'
import { useNavigate  , useParams } from 'react-router'



function Interview() {
  
  const [activeSection, setActiveSection] = useState('technical')

  const {interview} = useParams()
  const navigate = useNavigate()

  // CHANGED: Read the generated backend report from the existing interview context instead of sampleReport.
  const { report: generatedReport , error, loading, getResumePdf } = useInteview()
  let report = generatedReport ?? {}
  // CHANGED: Keep the existing UI rendering the corresponding arrays from the backend report.
  const technicalQuestions = report.technicalQuestions ?? []
  const behavioralQuestions = report.behavioralQuestions ?? []
  const skillGaps = report.skillGaps ?? []
  const preparationPlan = report.preparationPlan ?? []

  
  const handleHomePage = ()=>{
    navigate('/')
  } 

  const handleGenerateResumePdf = ()=>{ 
     getResumePdf(interview)
  }

  return (
    <main className="interview-report">
      <aside className="report-sidebar" aria-label="Report sections">
        <a className="report-brand" href="#report-top"><span className="brand-mark">AI</span><span>Interview report</span></a>
        <div className="sidebar-caption">SECTIONS</div>
        <nav className="report-nav" aria-label="Interview report sections">
          <button type="button" className={activeSection === 'technical' ? 'active' : ''} aria-pressed={activeSection === 'technical'} onClick={() => setActiveSection('technical')}><span className="nav-symbol">T</span>Technical Questions</button>
          <button type="button" className={activeSection === 'behavioral' ? 'active' : ''} aria-pressed={activeSection === 'behavioral'} onClick={() => setActiveSection('behavioral')}><span className="nav-symbol">B</span>Behavioral Questions</button>
          <button type="button" className={activeSection === 'roadmap' ? 'active' : ''} aria-pressed={activeSection === 'roadmap'} onClick={() => setActiveSection('roadmap')}><span className="nav-symbol">R</span>Road Map</button>
          <button type='button' className={activeSection === 'home' ? 'active' : ''} aria-pressed={activeSection==='home'} onClick={handleHomePage}><span className="nav-symbol">H</span>Home</button>
        </nav>
        <div className="sidebar-note">
          <span className="note-icon">✦</span>
          <p>Work through each answer out loud to build confidence.</p>
        </div>

      <div className='resumePdf'>
       
         <button className='button primary-button' onClick={handleGenerateResumePdf} disabled={loading}> <i className="ri-bard-fill"></i> &nbsp;{loading ? 'Preparing PDF...' : 'Download AI Generated Resume'}</button>
      </div>
      </aside>

      <section className="report-main" id="report-top" aria-live="polite">
        {/* ADDED: Show report loading and export errors alongside the report content. */}
        {error && <p role="alert" style={{ color: '#ff7da5' }}>{error}</p>}
        {activeSection === 'technical' && <section className="question-section">
          <div className="section-title"><h2>Technical Questions</h2><span className="count-badge">{technicalQuestions.length} questions</span></div>
          {technicalQuestions.length ? technicalQuestions.map((item, index) => (
            <details className="question-card" key={`technical-${index}`} open={index === 0}>
              <summary><span className="question-number">Q{index + 1}</span><span className="question-prompt">{item.question}</span><span className="question-chevron" aria-hidden="true" /></summary>
              <div className="question-details">
                {item.intention && <div className="intent-box"><span className="detail-label">INTENTION</span><p>{item.intention}</p></div>}
                {item.answer && <div className="answer-box"><span className="detail-label">MODEL ANSWER</span><p>{item.answer}</p></div>}
              </div>
            </details>
          )) : <p className="empty-state">Technical questions will appear here when your report is ready.</p>}
        </section>}

        {activeSection === 'behavioral' && <section className="question-section">
          <div className="section-title"><h2>Behavioral Questions</h2><span className="count-badge">{behavioralQuestions.length} questions</span></div>
          {behavioralQuestions.length ? behavioralQuestions.map((item, index) => (
            <details className="question-card" key={`behavioral-${index}`}>
              <summary><span className="question-number">Q{index + 1}</span><span className="question-prompt">{item.question}</span><span className="question-chevron" aria-hidden="true" /></summary>
              <div className="question-details">
                {item.intention && <div className="intent-box"><span className="detail-label">INTENTION</span><p>{item.intention}</p></div>}
                {item.answer && <div className="answer-box"><span className="detail-label">MODEL ANSWER</span><p>{item.answer}</p></div>}
              </div>
            </details>
          )) : <p className="empty-state">Behavioral questions will appear here when your report is ready.</p>}
        </section>}

        {activeSection === 'roadmap' && <section className="question-section roadmap-section">
          <div className="section-title"><h2>Road Map</h2><span className="count-badge">{preparationPlan.length} days</span></div>
          {preparationPlan.length ? <div className="plan-list">{preparationPlan.map((day, index) => (
            <article className="plan-card" key={day._id ?? `day-${index}`}>
              <div className="day-number">{day.day ?? index + 1}</div>
              <div className="plan-content"><span className="detail-label">DAY {day.day ?? index + 1}</span><h3>{day.focus}</h3><ul>{(day.tasks ?? []).map((task, taskIndex) => <li key={taskIndex}>{task}</li>)}</ul></div>
            </article>
          ))}</div> : <p className="empty-state">Your preparation plan will appear here when your report is ready.</p>}
        </section>}
      </section>

      <aside className="skills-sidebar" aria-labelledby="skill-gaps-title">
        <div className="score-panel">
          <span className="sidebar-caption">MATCH SCORE</span>
          <div className="match-ring" style={{ '--score': `${report.matchScore ?? 0}%` }} aria-label={`${report.matchScore ?? 0}% match`}>
            <span>{report.matchScore ?? 0}<small>%</small></span>
          </div>
          <p className="score-caption">{(report.matchScore ?? 0) >= 70 ? 'Strong match for this role' : 'Build your match with focused practice'}</p>
        </div>
        <div className="skills-heading"><span className="sidebar-caption">YOUR PROFILE</span><h2 id="skill-gaps-title">SKILL GAPS</h2></div>
        <div className="skill-list">
          {skillGaps.length ? skillGaps.map((gap, index) => <div className={`skill-item severity-border-${(gap.severity || 'low').toLowerCase()}`} key={`${gap.skill}-${index}`}><span className={`skill-name severity-text-${(gap.severity || 'low').toLowerCase()}`}>{gap.skill}</span></div>) : <p className="empty-state">No skill gaps to show yet.</p>}
        </div>
      </aside>
    </main>
  )
}

export default Interview
