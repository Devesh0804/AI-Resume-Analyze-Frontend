import React from 'react'
import '../Style/home.scss'
import { useInteview } from '../Hooks/useInterview'
import { useState ,useRef } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../../Auth/Hooks/useAuth'


// we can make design from -: google stitch
function Home() {
  
 const {loading , error, generateReport , reports} = useInteview()
 const {loading: authLoading, handleLogout} = useAuth()
 const [jobDescription , setJobDescription] = useState()
 const [self_description , setSelf_description] = useState()
 const [showText , setShowText] = useState("")

 const navigate = useNavigate()

 const handleSignOut = async () => {
   if (await handleLogout()) navigate('/login')
 }

 const resumeInputRef = useRef()

 const handleGenerateReport = async()=>{
   // CHANGED: File inputs expose selected files through `files`, not `file`.
   const resumeFile = resumeInputRef.current?.files?.[0]
   if (!resumeFile) {
     setShowText('Please upload your resume before generating the report.')
     return
   }
   if (resumeFile.type !== 'application/pdf' || resumeFile.size > 3 * 1024 * 1024) {
     // ADDED: Match client-side resume checks to the backend PDF and 3 MB limits.
     setShowText(resumeFile.type !== 'application/pdf' ? 'Please choose a PDF file.' : 'The resume must be 3 MB or smaller.')
     resumeInputRef.current.value = ''
     return
   }
   if (!jobDescription?.trim() || !self_description?.trim()) {
     setShowText('Please enter both the job description and your self description.')
     return
   }

   // CHANGED: Pass the file using the `resume` key expected by the hook/API.
   const data = await generateReport({jobDescription, self_description, resume: resumeFile})
   // CHANGED: Navigate only after a report was successfully returned.
   if (data?._id) navigate(`interview/${data._id}`)
 }


 const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
        // console.log("File uploaded:", file);
        console.log("File name:", file.name);
        // console.log("File size:", file.size);
        // console.log("File type:", file.type);
        setShowText(file.name)
    }

};

if(loading){
  return(
    <main className='loading-screen'>Loading your interview plan...</main>
  )
}
  return (
     <main className='home' style={{ flexDirection: 'column', gap: '1.5rem' }}>
      {error && <p role="alert" style={{ color: '#ff7da5' }}>{error}</p>}
        <div style={{ width: 'min(100%, 1040px)', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="button primary-button" onClick={handleSignOut} disabled={authLoading}>
            {authLoading ? 'Logging out...' : 'Logout'}
          </button>
        </div>
        <div className="interview-input-group">
            <div className="left">
            <div className="section-heading">
              <span className="eyebrow">INTERVIEW PREPARATION</span>
              <h1>Build your interview report</h1>
              <p>Share the role details and a little about yourself to create a focused preparation guide.</p>
            </div>
            <div className="input-group job-description-group">
              <label htmlFor="jobDescription">Job description</label>
              <small>Paste the responsibilities and qualifications for the role.</small>
              <textarea onChange={(event)=> setJobDescription(event.target.value)} name="jobDescription" id="jobDescription" placeholder='Paste the job description here...'></textarea>
            </div>
        </div>
        <div className="right">
            <div className="input-group">
                <div className="field-heading">
                  <label htmlFor="resume">Resume</label>
                  <small className='highlight'>Use your resume and self description together for the best result.</small>
                </div>
                <label className="file-label" htmlFor="resume"><span className="upload-title">Upload your resume</span><span className="upload-hint">PDF format</span></label>
                <input ref={resumeInputRef} hidden type="file"  name="resume" id='resume' accept='.pdf ' onChange={handleFileChange}/>
                 <p role={showText.startsWith('Please') ? 'alert' : undefined}>{showText}</p>
                 {/* ADDED: Display backend, AI, and database errors inline in the existing form. */}
                 
        

                 <div className="input-group">
                <label htmlFor="self_description">Self description</label>
                <small>Highlight your experience, strengths, and goals.</small>
                <textarea type="text" onChange={(event)=> setSelf_description(event.target.value)}  name="self_description" id='self_description' placeholder='Tell us about your background and what you bring to this role...'></textarea>
            </div>
            <button className='button primary-button' onClick={handleGenerateReport} disabled={loading}>{loading ? 'Generating report...' : 'Generate interview report'}</button>
            </div>
        </div>
        </div>


        {/* ADDED: Render the reports already loaded into the interview context. */}
        <section aria-labelledby="recent-reports-title" style={{
          width: 'min(100%, 1040px)',
          padding: '1.5rem',
          border: '1px solid rgba(255, 255, 255, 0.09)',
          borderRadius: '1.25rem',
          background: 'rgba(48, 45, 48, 0.92)',
          boxShadow: '0 24px 70px rgba(0, 0, 0, 0.3)',
          color: '#f5f1f3'
        }}>
          <div className="section-heading">
            <span className="eyebrow">YOUR HISTORY</span>
            <h2 id="recent-reports-title" style={{ color: '#fff' }}>Recent interview reports</h2>
            <p>Open a report to review its questions and preparation plan.</p>
          </div>

          <div style={{ display: 'grid', gap: '0.65rem', marginTop: '1rem' }}>
            {reports?.length ? reports.map((report) => (
              <button
                key={report._id}
                type="button"
                onClick={() => navigate(`/interview/${report._id}`)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  width: '100%',
                  padding: '0.9rem 1rem',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '0.75rem',
                  background: 'rgba(27, 25, 28, 0.65)',
                  color: '#f5f1f3',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <span>
                  <strong style={{ display: 'block' }}>{report.title || 'Interview report'}</strong>
                  <small style={{ color: '#aaa4a8' }}>
                    {report.createdAt ? new Date(report.createdAt).toLocaleDateString() : 'Generated report'}
                  </small>
                </span>
                <span style={{ color: '#ff7da5', whiteSpace: 'nowrap' }}>
                  {report.matchScore ?? 'N/A'}{report.matchScore != null ? '% match' : ''} &gt;
                </span>
              </button>
            )) : (
              <p style={{ margin: 0, color: '#aaa4a8' }}>No interview reports yet. Generate your first report above.</p>
            )}
          </div>
        </section>


    </main>


)
}

export default Home
