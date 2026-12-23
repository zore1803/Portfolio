import React, { useState } from 'react';
import { ArrowUpRight, Bluetooth, Briefcase, Building2, Github, Globe, Shield, Workflow } from 'lucide-react';

const Projects = () => {
  const [selectedId, setSelectedId] = useState(1);

  const projects = [
    {
      id: 1,
      title: 'LOQIT',
      subtitle: 'Lost Phone Tracking Platform (Android + Web + Police Portal)',
      description:
        'An Android app (React Native/Expo) where owners register a phone against a unique ID tied to its IMEI/SIM and mark it lost from a web portal. BLE tracking with a crowd-sourced fallback: other LOQIT users\' phones detect a lost device nearby and report its location. BLE hardware-identity binding through a cryptographic trust chain stops spoofing and cloning. A police admin portal gives GIS-based real-time tracking, incident logging and sub-second REST sync, secured with OAuth 2.0/JWT, RBAC across 3 roles, encrypted APIs and input validation.',
      tech: ['React Native', 'Expo', 'Supabase', 'PostgreSQL', 'REST APIs', 'RBAC'],
      github: 'https://github.com/zore1803',
      live: 'https://loqit-psi.vercel.app/',
      period: 'Oct 2025 - Present',
      icon: Bluetooth,
      featured: true,
      accent: 'var(--c-accent)',
    },
    {
      id: 5,
      title: 'DataCircles CRM',
      subtitle: 'Live CRM & Client Portal',
      description:
        "DataCircles Technology's production MERN CRM and Client Portal, live at app.datacircles.in. I work across front-end and backend modules: package purchasing, the billing module (Razorpay payments, invoice generation, GST e-invoicing), Kanban and Gantt project tracking, documents and meetings, secured with JWT role-based auth. Purchases run through the backend: it creates the Razorpay order, verifies the payment and updates MongoDB. Client data is isolated by checking role and organisation on the server and scoping every query by organisation. Recent work: invoice and quotation PDF templates, a super-admin console, multi-organisation accounts and audit-driven security fixes. Releases deploy through GitHub Actions to a Hostinger VPS.",
      tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Razorpay', 'JWT'],
      live: 'https://app.datacircles.in',
      period: 'Jun 2026 - Present',
      icon: Briefcase,
      accent: 'var(--c-accent-3)',
    },
    {
      id: 6,
      title: 'VighnaTech Check-in',
      subtitle: 'Hotel Guest Check-in & Police Reporting',
      description:
        "VighnaTech's first product: a hotel guest check-in and foreign-guest police reporting system, deployed on Hostinger. VighnaTech is the software services startup I founded to build custom web software (CRM, hotel and restaurant systems) for small businesses.",
      tech: ['Web App', 'Node.js', 'Hostinger', 'Police Reporting'],
      period: 'Dec 2026 - Present',
      icon: Building2,
      accent: 'var(--c-violet)',
    },
    {
      id: 2,
      title: 'E-Guruji',
      subtitle: 'Full Stack Puja Booking Platform',
      description:
        'A puja booking platform connecting customers and pandits, with customer, pandit and admin roles. Built with React, TypeScript and Vite on a Supabase backend: Postgres with 7 tables, Supabase Auth, row-level security (role checks through a SECURITY DEFINER function) and 3 Deno Edge Functions. Includes LiveKit live streams and a manual UPI QR payment flow where bookings wait for payment verification.',
      tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Supabase', 'RLS', 'LiveKit'],
      github: 'https://github.com/zore1803/guruji-pooja-seva-portal',
      live: 'https://seva-profile-scribe.vercel.app/',
      period: 'Sep - Oct 2024',
      icon: Workflow,
      accent: 'var(--c-accent-2)',
    },
    {
      id: 4,
      title: 'Portfolio v2',
      subtitle: 'This Website',
      description:
        'A cinematic portfolio interface with orbital navigation, glass panels, responsive command surfaces, and custom visual language.',
      tech: ['React', 'TypeScript', 'Tailwind', 'Vite'],
      github: 'https://github.com/zore1803/Portfolio',
      period: '2025',
      icon: Globe,
      accent: 'var(--c-accent-3)',
    },
  ];

  const activeProject = projects.find((project) => project.id === selectedId) ?? projects[0];

  return (
    <section id="projects" className="section-wrap">
      <div className="soft-glow left-[-6rem] top-32 h-72 w-72 rounded-full bg-[var(--c-accent-2)]" />
      <div className="section-inner">
        <div className="mb-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="section-label mb-4">Selected Work</p>
            <h2 className="section-heading">
              <span className="warm-text">Projects</span>
            </h2>
          </div>
          <p className="section-desc lg:justify-self-end">
            Production-grade web and mobile builds shaped around authentication, database ownership, secure payments, device recovery, and practical security analysis.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.18fr_0.82fr]">
          <article
            className="glass-panel project-feature-panel flex flex-col justify-center p-6 md:p-8"
            style={{ boxShadow: `0 0 48px color-mix(in srgb, ${activeProject.accent} 24%, transparent)` }}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ background: `${activeProject.accent}22`, color: activeProject.accent }}>
                    <activeProject.icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-black uppercase leading-none text-[var(--c-text)]">
                      {activeProject.title}
                    </h3>
                    <p className="text-sm text-[var(--c-text-muted)]">{activeProject.subtitle}</p>
                  </div>
                </div>
                <p className="max-w-3xl text-sm leading-7 text-[var(--c-text-muted)]">{activeProject.description}</p>
              </div>
              <span className="tag">{activeProject.period}</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeProject.tech.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {activeProject.github && (
                <a href={activeProject.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Github size={16} /> Code
                </a>
              )}
              {activeProject.live && (
                <a href={activeProject.live} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <ArrowUpRight size={16} /> Live Demo
                </a>
              )}
            </div>
          </article>

          <div className="space-y-4">
            {projects.map((project, idx) => (
              <button
                key={project.id}
                onClick={() => setSelectedId(project.id)}
                className={`glass-panel project-selector w-full p-4 text-left transition ${
                  activeProject.id === project.id ? 'border-[var(--c-accent-2)]' : ''
                }`}
                style={{ transitionDelay: `${idx * 0.08}s` }}
              >
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg" style={{ background: `${project.accent}22`, color: project.accent }}>
                    <project.icon size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="truncate font-display text-lg font-black uppercase leading-none text-[var(--c-text)]">{project.title}</h4>
                      {project.featured && (
                        <span className="rounded bg-[var(--c-accent-2)]/20 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-[var(--c-accent-3)]">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-[var(--c-text-muted)]">{project.subtitle}</p>
                    <div className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[var(--c-text-muted)]">
                      <Shield size={13} style={{ color: project.accent }} />
                      {project.tech.slice(0, 3).join(' / ')}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
