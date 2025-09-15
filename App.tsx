import React from 'react';
import type { Education, Experience, Project, Certification, Activity } from './types';
import { resumeData } from './data/resumeData';
import { Section } from './components/Section';
import { Header } from './components/Header';
import { SkillBadge } from './components/SkillBadge';
import { MailIcon, PhoneIcon, LinkedInIcon, CodeIcon, SendIcon } from './components/icons';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-primary font-sans text-text-primary">
      <Header />
      <main className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-24">

        <section id="hero" className="text-center py-20">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2">
              Welcome to my Portfolio
            </h1>
            <h2 className="text-2xl sm:text-3xl font-bold text-accent mb-4">
              I'm {resumeData.name}
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              {resumeData.objective}
            </p>
            <div className="flex justify-center items-center space-x-6 text-text-secondary">
              <a href={`mailto:${resumeData.contact.email}`} className="flex items-center space-x-2 hover:text-accent transition-colors duration-300">
                <MailIcon className="w-5 h-5" />
                <span>Email</span>
              </a>
              <a href={resumeData.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-accent transition-colors duration-300">
                <LinkedInIcon className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <div className="flex items-center space-x-2">
                <PhoneIcon className="w-5 h-5" />
                <span>{resumeData.contact.phone}</span>
              </div>
            </div>
          </div>
        </section>

        <Section title="Work Experience" id="experience">
          <div className="space-y-8">
            {resumeData.experience.map((exp, index) => (
              <ExperienceCard key={index} exp={exp} />
            ))}
          </div>
        </Section>
        
        <Section title="Projects" id="projects">
          <div className="grid md:grid-cols-2 gap-6">
            {resumeData.projects.map((proj, index) => (
              <ProjectCard key={index} proj={proj} />
            ))}
          </div>
        </Section>

        <Section title="Skills" id="skills">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-accent mb-3">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.technical.map(skill => <SkillBadge key={skill} skill={skill} />)}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-accent mb-3">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.soft.map(skill => <SkillBadge key={skill} skill={skill} variant="secondary" />)}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-accent mb-3">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.languages.map(lang => <SkillBadge key={lang} skill={lang} variant="secondary" />)}
              </div>
            </div>
          </div>
        </Section>
        
        <Section title="Education" id="education">
          <div className="space-y-6">
            {resumeData.education.map((edu, index) => (
              <EducationCard key={index} edu={edu} />
            ))}
          </div>
        </Section>
        
        <Section title="Certifications & Activities" id="certifications">
            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-xl font-bold text-accent mb-4">Certifications</h3>
                    <ul className="list-disc list-inside space-y-2 text-text-secondary">
                        {resumeData.certifications.map((cert, index) => <li key={index}>{cert.name}</li>)}
                    </ul>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-accent mb-4">Club Activities</h3>
                    {resumeData.activities.map((activity, index) => <ActivityCard key={index} activity={activity} />)}
                </div>
            </div>
        </Section>

        <Section title="Contact Me" id="contact">
          <div className="max-w-xl mx-auto text-center">
            <p className="text-text-secondary mb-8">
              I'm open to discussing new opportunities and creative ideas. Feel free to reach out!
            </p>
            <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
                  placeholder="Mohammed Yasir Khan"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
                  placeholder="yasir.khan@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-1">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={4}
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
                  placeholder="I'd like to connect about..."
                  required
                ></textarea>
              </div>
              <div className="text-center pt-4">
                <button 
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-md text-primary bg-accent hover:bg-opacity-90 transition-colors"
                >
                  Send Message
                  <SendIcon className="ml-2 -mr-1 h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </Section>

      </main>
      <footer className="text-center py-6 border-t border-border text-text-secondary">
          <p>&copy; {new Date().getFullYear()} Mohammed Yasir Khan. All rights reserved.</p>
      </footer>
    </div>
  );
};

const ExperienceCard: React.FC<{ exp: Experience }> = ({ exp }) => (
  <div className="bg-secondary p-6 rounded-lg border border-border shadow-lg transition-transform transform hover:-translate-y-1">
    <div className="flex justify-between items-start mb-2">
      <div>
        <h3 className="text-xl font-bold text-accent">{exp.role}</h3>
        <p className="text-md font-semibold text-text-primary">{exp.company}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-sm text-text-secondary">{exp.period}</p>
        <p className="text-sm text-text-secondary">{exp.location}</p>
      </div>
    </div>
    <ul className="list-disc list-inside space-y-2 text-text-secondary mt-4">
      {exp.details.map((detail, i) => <li key={i}>{detail}</li>)}
    </ul>
  </div>
);

const ProjectCard: React.FC<{ proj: Project }> = ({ proj }) => (
    <div className="bg-secondary p-6 rounded-lg border border-border shadow-lg flex flex-col h-full hover:border-accent transition-colors duration-300">
        <h3 className="text-xl font-bold text-accent mb-2">{proj.title}</h3>
        <ul className="list-disc list-inside space-y-2 text-text-secondary flex-grow">
            {proj.description.map((desc, i) => <li key={i}>{desc}</li>)}
        </ul>
        {proj.techStack && (
            <div className="mt-4 pt-4 border-t border-border">
                <p className="text-sm text-text-secondary flex items-center gap-2">
                  <CodeIcon className="w-4 h-4 text-accent" />
                  <strong>Tech Stack:</strong> {proj.techStack}
                </p>
            </div>
        )}
    </div>
);

const EducationCard: React.FC<{ edu: Education }> = ({ edu }) => (
  <div className="bg-secondary p-4 rounded-lg border border-border flex justify-between items-center">
    <div>
        <h4 className="font-bold text-text-primary">{edu.institution}</h4>
        <p className="text-sm text-text-secondary">{edu.degree} in {edu.field}</p>
    </div>
    <div className="text-right">
        <p className="font-semibold text-accent">{edu.achievement}</p>
        <p className="text-sm text-text-secondary">{edu.period}</p>
    </div>
  </div>
);

const ActivityCard: React.FC<{ activity: Activity }> = ({ activity }) => (
  <div className="bg-secondary p-4 rounded-lg border border-border">
    <h4 className="font-bold text-text-primary">{activity.organization} - {activity.role}</h4>
    <p className="text-sm text-text-secondary mb-2">{activity.location}</p>
    <ul className="list-disc list-inside space-y-1 text-text-secondary">
        {activity.details.map((detail, i) => <li key={i}>{detail}</li>)}
    </ul>
  </div>
);


export default App;