import { m } from 'framer-motion'
import {
  Download, MapPin, ArrowLeft,
  User, Zap, Briefcase, Clock, Code2, Award, GraduationCap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { profilePageSchema } from '../seo/structured-data'

/* ── One unique colour per section ─────────────────────────────── */
const C = {
  summary:    '#0AFF9D', // green
  competencies: '#F5A623', // amber
  experience: '#60a5fa', // blue
  earlier:    '#a78bfa', // violet
  projects:   '#fb7185', // rose
  certs:      '#34d399', // emerald
  education:  '#e879f9', // fuchsia
} as const

/* ── Data ───────────────────────────────────────────────────────── */
const PROFILE = [
  'Software delivery and project management professional with 13+ years\u2019 experience across SaaS, automotive, healthcare and the public sector. Experienced in end-to-end software delivery across multiple concurrent projects, from requirements gathering and planning through to implementation and release. Work spans national public sector programmes, enterprise integrations, database migrations and the adoption of AI-driven solutions and automation.',
  'Leads multidisciplinary, geographically distributed teams of up to 25 people, managing delivery governance, risk, dependencies and change across Agile and Waterfall environments. Has shaped product and programme strategy with the C-suite, with a growing focus on integrating AI into software development, testing and business workflows. Doubled release frequency at a SaaS company by improving how teams plan and deliver.',
]

const SKILLS = [
  { label: 'Project and delivery management', value: 'requirements, scope, planning, scheduling, implementation, releases, SDLC' },
  { label: 'Governance and control',          value: 'delivery governance, RAID, risk and dependency management, change control, UAT' },
  { label: 'Leadership',                      value: 'multidisciplinary and distributed teams, stakeholder management, resource planning, recruitment' },
  { label: 'Technical delivery',              value: 'systems integration, data migration, APIs, CI/CD, cloud platforms, test automation' },
  { label: 'AI adoption',                     value: 'AI-assisted development, agentic workflows, AI implementation, Claude Code' },
  { label: 'Delivery tools',                  value: 'Jira, Azure DevOps, GitLab, Miro, TestRail, Qase' },
  { label: 'Development and AI tools',        value: 'Claude Code, TypeScript, React, Next.js, SQL, PostgreSQL, AWS, Azure' },
  { label: 'Testing tools',                   value: 'Playwright, Playwright MCP, JMeter, Postman, Swagger, Mockoon, OWASP ZAP' },
]

const ROLES = [
  {
    title:    'QA Lead',
    focus:    'Software Delivery and Quality Engineering',
    company:  'CitNOW Group',
    sector:   'Automotive software for dealers and manufacturers',
    period:   'Jun 2026 – Present',
    summary:  'Platform lead for Dealerweb, a showroom and lead management system with almost 16,000 users. Lead delivery and QA from start to finish across multiple concurrent projects.',
    achievements: [
      'Turn requirements and scope into project plans, sprints and release schedules',
      'Lead a 10-person global test team and coordinate 20+ developers, product owners and specialists',
      'Lead delivery of a wide range of integrations with global car manufacturers and third parties',
      'Run weekly and fortnightly releases across projects, managing risks and cross-functional dependencies',
      'Oversaw a PostgreSQL database migration involving hundreds of millions of records',
      'Managed implementation of the Crescendo AI chatbot and a Salesforce-connected React360 integration',
      'Introduced AI-assisted development and automation, improving test creation, coverage and efficiency',
      'Delivered a full automated test suite for Dealerweb, alongside integration and performance testing',
    ],
  },
  {
    title:    'Head of QA',
    focus:    'Delivery Operations and Quality',
    company:  'Cloudbooking',
    sector:   'Workplace management SaaS',
    period:   'Mar 2025 – Dec 2025',
    summary:  'Promoted from Lead QA to the senior management team, directing delivery operations, QA strategy and performance for a 17-person team across web, mobile and tablet products.',
    achievements: [
      'Doubled release frequency from monthly to twice monthly by overhauling Agile delivery',
      'Cut manual regression effort by 50% through targeted automation and tighter sprint scope',
      'Raised test coverage from 45% to 90% in six months by testing earlier and using AI to write tests',
      'Shaped product and programme strategy with the C-suite while directing recruitment and resourcing',
      'Drove the product roadmap from backlog to release as both Scrum Master and Product Owner',
    ],
  },
  {
    title:    'Test Manager',
    focus:    'Programme Delivery and QA',
    company:  'ITS Computing Ltd',
    sector:   'Software for government and private clients',
    period:   'Jun 2021 – Dec 2024',
    summary:  'Led delivery and QA across 25 people in the UK and India on major national public sector programmes in complex regulatory environments.',
    achievements: [
      'Owned delivery governance across all active programmes, covering change control, risk mitigation, UAT, performance testing and pre-release validation',
      'Led work for public sector clients including Land & Property Services, the Insolvency Service, NISRA, the Probation Board for Northern Ireland and Forensic Science Northern Ireland',
      'Ran Agile and Waterfall programmes side by side, with Scrum Master and Product Owner responsibilities',
      'Standardised governance and processes, giving every public sector account the same standards',
      'Contributed technical, delivery and risk input to public sector bids and tenders',
      'Built test automation from scratch, increasing regression coverage across all programmes',
    ],
  },
]

const EARLIER = [
  {
    title:    'Senior QA Engineer',
    focus:    null,
    company:  'HHAeXchange',
    sector:   'Homecare management software for US healthcare',
    period:   'Mar 2019 – Jun 2021',
    points: [
      'Worked with developers and product owners to plan sprints, refine the backlog and run UAT',
      'Led testing of new features on a large, regulated platform, from test planning to release sign-off',
    ],
  },
  {
    title:    'QA Engineer',
    focus:    null,
    company:  'Flowlens',
    sector:   'Cloud production, stock and CRM software',
    period:   'Sept 2017 – Mar 2019',
    points: [
      'Tested Xero and QuickBooks integrations as well as the core product, writing onboarding guides for staff',
    ],
  },
  {
    title:    'UK QA Lead',
    focus:    'Delivery of enterprise CRM platforms',
    company:  'Concentrix',
    sector:   'Global customer experience and technology services',
    period:   'Nov 2013 – Nov 2016',
    points: [
      'Led on-site delivery in the United States with stakeholders in Boston, New York and San Francisco',
      'Served major technology clients including Symantec, Riverbed, Polycom and Acronis',
      'Earned successive promotions, from intern to managing a 10-person team within three years',
    ],
  },
]

const PROJECTS = [
  {
    name:   'Stormont Watch',
    url:    'https://stormontwatch.com',
    label:  'stormontwatch.com',
    points: [
      'Independently built and launched a platform tracking Northern Ireland Assembly votes and expenses',
      'Used AI-assisted development and automated a daily feed from the Assembly\u2019s public API',
      'Covered in the Northern Irish press and used by MLAs, MPs, political parties and journalists',
    ],
  },
  {
    name:   'nickshawqa.com',
    url:    'https://nickshawqa.com',
    label:  'nickshawqa.com',
    points: [
      'Built a QA portfolio and knowledge base in React and TypeScript using Claude Code, with Playwright MCP for visual and sanity checks',
      'Wrote a 105+ article QA knowledge base across 13 topic areas',
      'Built 15+ portfolio projects, including a live 3D earthquake tracker using USGS real-time data and a live ISS tracker',
    ],
  },
  {
    name:   'ASAware',
    url:    'https://asaware.org',
    label:  'asaware.org',
    points: [
      'Built an information site raising awareness of axial spondyloarthritis (ankylosing spondylitis) in React, TypeScript and Vite',
      'Delivered the front end independently, including hosting, CI/CD and ongoing maintenance',
    ],
  },
]

const CERTIFICATIONS = [
  { name: 'Claude Code in Action',                issuer: 'Anthropic', year: '2026' },
  { name: 'Introduction to Agent Skills',         issuer: 'Anthropic', year: '2026' },
  { name: 'Certified Scrum Master (CSM)',         issuer: null,        year: '2025' },
  { name: 'Certified Scrum Product Owner (CSPO)', issuer: null,        year: '2025' },
  { name: 'ISTQB Foundation Certificate',         issuer: null,        year: '2013' },
]

/* ── Shared sub-components ──────────────────────────────────────── */
type LucideIcon = React.ComponentType<{ size?: number; style?: React.CSSProperties }>

function SectionHeading({
  children,
  icon: Icon,
  color,
}: {
  children: React.ReactNode
  icon: LucideIcon
  color: string
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <Icon size={15} style={{ color, flexShrink: 0 }} />
      <h2
        className="font-display font-bold text-[1.375rem] leading-none whitespace-nowrap"
        style={{ color }}
      >
        {children}
      </h2>
      <div className="flex-1 h-px bg-bg-border" aria-hidden="true" />
    </div>
  )
}

function Bullet({ color }: { color: string }) {
  return <span className="flex-shrink-0 mt-[5px] text-[8px]" style={{ color }}>▸</span>
}

function AccentBar({ color }: { color: string }) {
  return (
    <div
      className="w-0.5 flex-shrink-0 rounded-full transition-colors duration-200"
      style={{ backgroundColor: `${color}35` }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = color)}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = `${color}35`)}
    />
  )
}

/* ── Page ───────────────────────────────────────────────────────── */
export default function CV() {
  return (
    <>
      <SEOHead
        title="CV | Nick Shaw, Software Delivery Manager"
        description="Online CV for Nick Shaw, Software Delivery Manager and Technical Project Manager with 13+ years' experience across SaaS, automotive, healthcare and the public sector."
        canonicalUrl="/cv"
        jsonLd={profilePageSchema()}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10 py-8 sm:py-12 md:py-16">

        {/* ── Back link ─────────────────────────────────── */}
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mb-10"
        >
          <Link
            to="/about"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-text-muted hover:text-link transition-colors duration-150"
          >
            <ArrowLeft size={13} /> Back to about
          </Link>
        </m.div>

        {/* ── Header ────────────────────────────────────── */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-10 md:mb-14"
        >
          <h1 className="font-display font-bold text-[clamp(2rem,5vw,3rem)] text-text-primary leading-tight tracking-[-0.02em]">
            Nick Shaw
          </h1>
          <p className="text-accent font-mono text-[13px] tracking-widest uppercase mt-1">
            Software Delivery Manager · Technical Project Manager
          </p>
          <p className="text-text-muted font-mono text-[11px] mt-1">
            SaaS · Automotive · Healthcare · Public Sector
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-text-muted font-mono text-[11px]">
            <span className="flex items-center gap-1.5"><MapPin size={11} /> Belfast, UK · Remote</span>
          </div>
          <a
            href="/Nick_Shaw_CV.pdf"
            download
            className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase border border-accent text-text-primary bg-accent/10 px-4 py-2 rounded-pill hover:bg-accent/20 transition-colors duration-150"
          >
            <Download size={12} />
            Download PDF
          </a>
        </m.div>

        {/* ── Professional Summary ───────────────────────── */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          className="mb-8 md:mb-12"
        >
          <SectionHeading icon={User} color={C.summary}>Professional Profile</SectionHeading>
          <div className="flex flex-col gap-4">
            {PROFILE.map((para) => (
              <p key={para.slice(0, 32)} className="text-text-secondary text-[15px] leading-[1.85]">{para}</p>
            ))}
          </div>
        </m.div>

        {/* ── Core Skills and Tools ─────────────────────── */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
          className="mb-8 md:mb-12"
        >
          <SectionHeading icon={Zap} color={C.competencies}>Core Skills and Tools</SectionHeading>
          <div className="flex flex-col gap-2">
            {SKILLS.map((s) => (
              <div key={s.label} className="flex items-start gap-2.5">
                <Bullet color={C.competencies} />
                <span className="text-text-secondary text-[13px] leading-relaxed">
                  <span className="font-semibold text-text-primary">{s.label}:</span> {s.value}
                </span>
              </div>
            ))}
          </div>
        </m.div>

        {/* ── Professional Experience ────────────────────── */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
          className="mb-8 md:mb-12"
        >
          <SectionHeading icon={Briefcase} color={C.experience}>Professional Experience</SectionHeading>
          <div className="flex flex-col gap-10">
            {ROLES.map((role) => (
              <div key={role.title + role.company} className="flex items-stretch gap-4 sm:gap-5">
                <AccentBar color={C.experience} />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-2 mb-1">
                    <div>
                      <span className="font-display font-semibold text-[15px] sm:text-[16px] text-text-primary">{role.title}</span>
                      {role.focus && (
                        <span className="font-mono text-[11px] text-text-muted ml-2 tracking-wide">{role.focus}</span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-text-muted sm:flex-shrink-0">{role.period}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-3">
                    <span className="font-mono text-[12px]" style={{ color: C.experience }}>{role.company}</span>
                    <span className="text-bg-border hidden sm:inline">·</span>
                    <span className="font-mono text-[11px] text-text-muted">{role.sector}</span>
                  </div>
                  <p className="text-text-secondary text-[14px] leading-relaxed mb-3">{role.summary}</p>
                  <ul className="space-y-2">
                    {role.achievements.map((a) => (
                      <li key={a} className="flex items-start gap-2.5">
                        <Bullet color={C.experience} />
                        <span className="text-text-secondary text-[13px] leading-relaxed">{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </m.div>

        {/* ── Earlier Experience ────────────────────────── */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-8 md:mb-12"
        >
          <SectionHeading icon={Clock} color={C.earlier}>Earlier Career</SectionHeading>
          <div className="flex flex-col gap-7">
            {EARLIER.map((role) => (
              <div key={role.title + role.company} className="flex items-stretch gap-4 sm:gap-5">
                <AccentBar color={C.earlier} />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-2 mb-1">
                    <div>
                      <span className="font-display font-semibold text-[15px] text-text-primary">{role.title}</span>
                      {role.focus && (
                        <span className="font-mono text-[11px] text-text-muted ml-2 tracking-wide">{role.focus}</span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-text-muted sm:flex-shrink-0">{role.period}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-3">
                    <span className="font-mono text-[12px]" style={{ color: C.earlier }}>{role.company}</span>
                    <span className="text-bg-border hidden sm:inline">·</span>
                    <span className="font-mono text-[11px] text-text-muted">{role.sector}</span>
                  </div>
                  <ul className="space-y-2">
                    {role.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <Bullet color={C.earlier} />
                        <span className="text-text-secondary text-[13px] leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </m.div>

        {/* ── Projects ──────────────────────────────────── */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-8 md:mb-12"
        >
          <SectionHeading icon={Code2} color={C.projects}>Projects</SectionHeading>
          <div className="flex flex-col gap-8">
            {PROJECTS.map((project) => (
              <div key={project.name} className="flex items-stretch gap-4 sm:gap-5">
                <AccentBar color={C.projects} />
                <div className="flex-1 min-w-0">
                  <div className="mb-3">
                    <span className="font-display font-semibold text-[15px] text-text-primary">{project.name}</span>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] ml-2 hover:underline"
                      style={{ color: C.projects }}
                    >
                      {project.label}
                    </a>
                  </div>
                  <ul className="space-y-2">
                    {project.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <Bullet color={C.projects} />
                        <span className="text-text-secondary text-[13px] leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </m.div>

        {/* ── Qualifications and Certifications ─────────── */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-8 md:mb-12"
        >
          <SectionHeading icon={Award} color={C.certs}>
            <span className="sm:hidden">Certifications</span>
            <span className="hidden sm:inline">Certifications and Training</span>
          </SectionHeading>
          <div className="flex flex-col">
            {CERTIFICATIONS.map((q) => (
              <div key={q.name} className="flex items-stretch gap-3 py-2.5">
                <AccentBar color={C.certs} />
                <div className="flex-1 flex items-baseline justify-between gap-4 min-w-0">
                  <div className="min-w-0">
                    <span className="font-display font-medium text-[13px] text-text-primary">{q.name}</span>
                    {q.issuer && (
                      <span className="font-mono text-[10px] text-text-muted ml-2">{q.issuer}</span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-text-muted flex-shrink-0">{q.year}</span>
                </div>
              </div>
            ))}
          </div>
        </m.div>

        {/* ── Education ─────────────────────────────────── */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-8 md:mb-12"
        >
          <SectionHeading icon={GraduationCap} color={C.education}>Education</SectionHeading>
          <div className="mb-2">
            <span className="font-display font-semibold text-[15px] text-text-primary">Queen's University, Belfast</span>
          </div>
          {([
            { degree: 'MA Creative Writing', grade: 'Merit', years: '2012 – 2013' },
            { degree: 'BA (Hons) English',   grade: '2:1',   years: '2007 – 2010' },
          ] as const).map((e) => (
            <div key={e.degree} className="flex items-stretch gap-3 py-2.5">
              <AccentBar color={C.education} />
              <div className="flex-1 flex items-baseline justify-between gap-4 min-w-0">
                <div>
                  <span className="font-display font-medium text-[13px] text-text-primary">{e.degree}</span>
                  <span className="font-mono text-[10px] text-text-muted ml-2">{e.grade}</span>
                </div>
                <span className="font-mono text-[11px] text-text-muted flex-shrink-0">{e.years}</span>
              </div>
            </div>
          ))}
        </m.div>

      </div>
    </>
  )
}
