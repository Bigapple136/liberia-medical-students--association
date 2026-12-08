/**
 * TODO: STOCK PHOTOS — Replace all images with real LMSA photography before launch.
 * Current stock photos come from Unsplash (see src/config/images.js).
 * Replace with: real event photos, student portraits, campus shots, volunteer work.
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarDays,
  FileText,
  Globe,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  MessageCircle,
  Network,
  Stethoscope,
  Users,
} from 'lucide-react';
import { PatternBackground } from '@components/common/SvgPatterns';
import { useAuth } from '@context/AuthContext';
import { ROUTES } from '@utils/constants';
import ImpactFeed from '@components/impact/ImpactFeed';

export default function HomePage() {
  const { user } = useAuth();
  // Spec §4.1: signed-in members get a one-click path back to the portal from
  // wherever they land post-login (D1 keeps the homepage as that landing).
  const firstName = user?.full_name?.trim().split(/\s+/)[0];
  return (
    <div className="home-page">
      {user && (
        <section className="border-b border-lmsa-100 bg-lmsa-50" aria-label="Member portal shortcut">
          <div className="section-shell flex flex-wrap items-center gap-x-6 gap-y-3 py-4">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-lmsa-900">
                Welcome back{firstName ? `, ${firstName}` : ''}
              </p>
              <p className="text-sm text-gray-600">
                Your membership, events, and profile live in the member portal.
              </p>
            </div>
            <Link
              to={ROUTES.PORTAL_DASHBOARD}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-lmsa-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-lmsa-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-lmsa-600 focus-visible:ring-offset-2"
            >
              Open your portal
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
      <section className="home-audience section-shell" aria-labelledby="audience-title">
        <div className="home-section-heading home-audience-heading">
          <div>
            <h2 id="audience-title">Start with what brings you here.</h2>
          </div>
          <p>
            Whether you are preparing for your first clinical rotation, building a
            partnership, or looking for ways to serve, LMSA has a place for you.
          </p>
        </div>

        <div className="audience-grid">
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            return (
              <Link key={audience.label} to={audience.link} className="audience-card">
                <span className="audience-card-number">0{index + 1}</span>
                <span className="audience-card-icon">
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="audience-card-title">{audience.label}</span>
                <span className="audience-card-description">{audience.description}</span>
                <span className="audience-card-action">
                  Explore your path <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="home-manifesto relative overflow-hidden" aria-labelledby="manifesto-title">
        <PatternBackground pattern="crosses" color="white" opacity={0.03} />
        <div className="section-shell home-manifesto-grid relative z-10">
          <div className="home-manifesto-copy">
            <h2 id="manifesto-title">Become the physician your community needs.</h2>
            <p>
              LMSA is a student-led community helping future physicians learn with
              purpose, lead with confidence, and serve with compassion.
            </p>
            <div className="home-action-row">
              <Link to="/about" className="button-light">
                Discover LMSA <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/register" className="button-outline-light">
                Become a member
              </Link>
            </div>
          </div>

          <div className="home-manifesto-note">
            <span className="home-note-index">01</span>
            <div className="home-note-rule" aria-hidden="true" />
            <p>
              We believe medical training is bigger than exams. It is preparation
              for a lifetime of service.
            </p>
            <span className="home-note-signature">LMSA / Since 1972</span>
          </div>
        </div>
      </section>

      <section className="home-focus section-shell" aria-labelledby="focus-title">
        <div className="home-section-heading">
          <div>
            <h2 id="focus-title">One community. Many ways to grow.</h2>
          </div>
          <Link to="/about/mission-vision" className="text-link">
            Read our mission <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="focus-grid">
          {focusAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <article key={area.title} className={`focus-card focus-card-${index + 1}`}>
                <div className="focus-card-topline">
                  <span>0{index + 1}</span>
                  <Icon size={25} strokeWidth={1.4} aria-hidden="true" />
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <Link to={area.link} className="text-link">
                  Learn more <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="home-impact" aria-labelledby="impact-title">
        <div className="section-shell home-impact-grid">
          <div className="home-impact-copy">
            <h2 id="impact-title">Student leadership with a lasting impact.</h2>
            <p>
              From the classroom to the community, LMSA creates practical ways for
              medical students to make a difference now and prepare for what comes
              next.
            </p>
            <Link to="/get-involved/volunteer" className="text-link">
              See how we serve <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="impact-stat-list">
            {impactStats.map((stat) => (
              <div className="impact-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-resources section-shell" aria-labelledby="resources-title">
        <div className="home-section-heading">
          <div>
            <h2 id="resources-title">Make your next move.</h2>
          </div>
          <p>Useful starting points for your studies, leadership, and life in LMSA.</p>
        </div>

        <div className="resource-grid">
          {resourcePaths.map((resource) => {
            const Icon = resource.icon;
            return (
              <Link key={resource.title} to={resource.link} className="resource-path">
                <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                <span>
                  <strong>{resource.title}</strong>
                  <small>{resource.description}</small>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>

      <ImpactFeed />

      <section className="home-join relative overflow-hidden" aria-labelledby="join-title">
        <PatternBackground pattern="dots" color="white" opacity={0.05} />
        <div className="section-shell home-join-inner relative z-10">
          <div>
            <h2 id="join-title">There is more to medical school when we move together.</h2>
          </div>
          <Link to="/register" className="button-light">
            Join LMSA <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

const audiences = [
  {
    icon: GraduationCap,
    label: 'Medical student',
    description: 'Find support, resources, and a community for every stage of training.',
    link: '/membership',
  },
  {
    icon: Users,
    label: 'Faculty member',
    description: 'Connect with the students and programs shaping Liberia\u2019s medical future.',
    link: '/about',
  },
  {
    icon: Award,
    label: 'Alumni',
    description: 'Keep building the next generation of physicians through your experience.',
    link: '/leadership/past-presidents',
  },
  {
    icon: Globe,
    label: 'Partner or donor',
    description: 'Invest in medical education, student leadership, and community health.',
    link: '/partnership',
  },
];

const focusAreas = [
  {
    icon: BookOpen,
    title: 'Learn',
    description: 'Study resources, symposia, research guidance, and peer mentorship for the road ahead.',
    link: '/academics/resources',
  },
  {
    icon: Lightbulb,
    title: 'Lead',
    description: 'Build the confidence and practical skills to lead with purpose in medicine and beyond.',
    link: '/leadership#stand',
  },
  {
    icon: HeartPulse,
    title: 'Serve',
    description: 'Turn your training into action through outreach, advocacy, and student welfare.',
    link: '/get-involved/volunteer',
  },
  {
    icon: Network,
    title: 'Connect',
    description: 'Find your people through committees, events, and a network that stays with you.',
    link: '/leadership/committees',
  },
];

const impactStats = [
  { value: '1972', label: 'LMSA founded' },
  { value: '04', label: 'Areas of focus' },
  { value: '01', label: 'Student voice' },
];

const resourcePaths = [
  {
    icon: CalendarDays,
    title: 'Attend an event',
    description: 'See what is happening across LMSA',
    link: '/events',
  },
  {
    icon: MessageCircle,
    title: 'Find a mentor',
    description: 'Learn from someone one step ahead',
    link: '/academics/mentorship',
  },
  {
    icon: FileText,
    title: 'Explore resources',
    description: 'Tools for your academic journey',
    link: '/academics/resources',
  },
  {
    icon: Stethoscope,
    title: 'Join a committee',
    description: 'Find the work that matters to you',
    link: '/get-involved/committees',
  },
];
