import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { contactLinks, education, experience, profile, skills } from '../data/portfolio';
import { asset } from '../utils/asset';
import '../styles/resume.css';

function ResumeContent({ photo }) {
  return (
    <article className="resume-paper" aria-label="Résumé">
      <div className="resume-heading">
        <div>
          <h1>{profile.name}</h1>
          <p className="resume-title">{profile.title}</p>
          <p>{profile.location}</p>
        </div>
        {photo && <img className="resume-photo" src={photo} alt={profile.name} />}
      </div>
      <ul className="resume-contact">
        {contactLinks.map(({ href, label }) => (
          <li key={href}><a href={href}>{label}</a></li>
        ))}
      </ul>

      <section>
        <h2>Professional Summary</h2>
        <p>{profile.summary}</p>
      </section>

      <section>
        <h2>Technical Skills</h2>
        {skills.map(({ title, items }) => (
          <p key={title}><strong>{title}:</strong> {items.join(', ')}</p>
        ))}
      </section>

      <section>
        <h2>Work Experience</h2>
        {experience.map(({ company, role, period, notes, technologies }) => (
          <div className="resume-job" key={company}>
            <h3>{role}</h3>
            <p className="resume-meta">{company} | {period}</p>
            <ul>{notes.map((note) => <li key={note}>{note}</li>)}</ul>
            {technologies?.length > 0 && <p>Technologies: {technologies.join(', ')}</p>}
          </div>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        <h3>{education.degree}</h3>
        <p className="resume-meta">{education.school} | {education.period}</p>
      </section>
    </article>
  );
}

export default function Resume() {
  const [includePhoto, setIncludePhoto] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState('idle');
  const photo = includePhoto && profile.photo ? asset(profile.photo) : undefined;
  const isDownloading = downloadStatus === 'pending';

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${profile.name} | Résumé`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      document.title = previousTitle;
    };
  }, []);

  async function downloadPdf() {
    setDownloadStatus('pending');
    try {
      const [{ pdf }, { default: ResumeDocument }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('../components/ResumeDocument'),
      ]);
      const photoUrl = photo && new URL(photo, window.location.href).href;
      const blob = await pdf(<ResumeDocument photo={photoUrl} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${profile.name.replace(/\s+/g, '_')}_Resume.pdf`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setDownloadStatus('idle');
    } catch {
      setDownloadStatus('error');
    }
  }

  return (
    <main className="resume-page">
      <div className="resume-toolbar actions">
        <Link to="/" className="secondary"><ArrowLeft size={17} /> Back to Portfolio</Link>
        <button type="button" className="primary" onClick={downloadPdf} disabled={isDownloading}>
          <Download size={17} /> {isDownloading ? 'Preparing PDF…' : 'Download PDF'}
        </button>
        <button type="button" className="secondary" onClick={() => window.print()}>
          <Printer size={17} /> Print Résumé
        </button>
        {profile.photo && (
          <label className="resume-photo-option">
            <input type="checkbox" checked={includePhoto} disabled={isDownloading}
              onChange={(event) => setIncludePhoto(event.target.checked)} />
            Include profile photo
          </label>
        )}
      </div>
      {downloadStatus === 'error' && (
        <p className="resume-error" role="alert">The PDF could not be generated. Please try again.</p>
      )}
      <ResumeContent photo={photo} />
    </main>
  );
}
