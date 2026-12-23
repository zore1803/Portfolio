import React from 'react';
import { BookOpen, Briefcase, Code2, GraduationCap, ShieldCheck } from 'lucide-react';

const Experience = () => {
  const timeline = [
    {
      role: 'Founder',
      company: 'VighnaTech, Mumbai',
      period: 'Dec 2026 - Present',
      details: [
        'Founded a software services startup building custom web software (CRM, hotel and restaurant systems) for small businesses.',
        'Lead product development, tech stack and client outreach.',
        'Building our first product: a hotel guest check-in and foreign-guest police reporting system, deployed on Hostinger.',
      ],
      color: 'var(--c-accent-2)',
    },
    {
      role: 'Junior Software Engineer Intern',
      company: 'DataCircles Technology, Thane',
      period: 'Jun 2026 - Present',
      details: [
        "Contributing to DataCircles' production MERN CRM and Client Portal across front-end (React + Vite) and backend (Node.js/Express) modules, live at app.datacircles.in.",
        'Part of a two-developer team. Built and reworked invoice and quotation PDF templates, with preview and print rendered from the backend PDF so they match the download.',
        'Built super-admin console features: email-OTP login with revocable sessions, customer and payment insights, subscription analytics (MRR/ARR) and a settings hub.',
        'Fixed a billing bug where stale Razorpay data returned 401 and blocked new purchases on expired subscriptions.',
        'Fixed security issues found in an audit: pinned JWT algorithms, IP-based rate limiting, organisation-scoped bulk deletes and email/SMS sends, and OTP guess limits, with regression tests.',
        'Also added multi-organisation accounts, Kanban Won/Lost stages and mobile layouts. Releases ship through GitHub Actions to a Hostinger VPS.',
      ],
      color: 'var(--c-accent-3)',
    },
    {
      role: 'Cybersecurity Trainee',
      company: 'AIIPLTech Pvt Ltd, Kharghar',
      period: 'May 2026 - Present',
      details: [
        'Instructor-led CompTIA Security+ and PenTest+ training across threat landscape, malware analysis, and risk management.',
        'Learning CIA Triad, attack surfaces, security controls, social engineering indicators, and mitigation strategies.',
      ],
      color: 'var(--c-violet)',
    },
    {
      role: 'Cybersecurity Intern',
      company: 'Elevate Labs',
      period: 'Jan 2026 - Apr 2026',
      details: [
        'Ran vulnerability assessments on systems and network configurations (weak credentials, open ports, improper access controls).',
        'Analyzed live traffic in Wireshark; built a Python vulnerability scanner and keylogger for authorized testing.',
        'Documented findings with High/Medium/Low risk ratings and remediation steps.',
      ],
      color: 'var(--c-accent)',
    },
    {
      role: 'Mathematics & Chemistry Tutor',
      company: 'Nitores Samarth Classes, Worli Village (Part-Time)',
      period: 'Jun 2023 - Present',
      details: [
        'Teach Mathematics and Chemistry to Class 11 and 12 students with personalized learning plans and doubt-solving sessions.',
        'Simplify complex concepts to improve student understanding and academic performance.',
        'Strengthened communication, mentoring, and problem-solving skills through one-on-one and group teaching.',
      ],
      color: 'var(--c-accent)',
    },
    {
      role: 'Cyber Security Learner',
      company: 'TryHackMe (Virtual)',
      period: 'Nov 2025 - Jan 2026',
      details: [
        'Completed 77+ hours of structured security learning across Cyber Security 101 and CompTIA PenTest+ paths.',
        'Ranked Top 5% globally across 100+ challenge rooms covering networking, Linux, Active Directory, cryptography, and web security.',
      ],
      color: 'var(--c-accent-2)',
    },
  ];

  const roleIcons = [Briefcase, Code2, GraduationCap, ShieldCheck, BookOpen, ShieldCheck];

  return (
    <section id="career" className="section-wrap">
      <div className="section-inner">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="section-label mb-4">Experience</p>
            <h2 className="section-heading">
              Experience & <span className="gradient-text">Practice</span>
            </h2>
          </div>
          <p className="section-desc lg:justify-self-end">
            A focused timeline of my full-stack work, analyst training, internship work, hands-on labs, and security tool development.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {timeline.map((item, index) => {
            const RoleIcon = roleIcons[index] ?? Briefcase;
            return (
            <article
              key={item.role}
              className="glass-panel reveal reveal-up p-5"
              style={{ transitionDelay: `${index * 0.08}s` }}
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: `${item.color}22`, color: item.color }}
                >
                  <RoleIcon size={20} />
                </span>
                <span className="tag">{item.period}</span>
              </div>
              <h3 className="font-display text-xl font-black uppercase leading-none text-[var(--c-text)]">{item.role}</h3>
              <p className="mt-2 text-sm font-bold" style={{ color: item.color }}>{item.company}</p>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-[var(--c-text-muted)]">
                {item.details.map((detail) => (
                  <li key={detail} className="border-l-2 pl-3" style={{ borderColor: item.color }}>
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
