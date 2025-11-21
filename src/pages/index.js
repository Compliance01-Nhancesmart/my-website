import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
// import HomepageFeatures from '@site/src/components/HomepageFeatures';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)} style={{padding: '12rem 0'}}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/category/attendenz">
            Get Started with Attendenz
          </Link>
        </div>
      </div>
    </header>
  );
}

const FeatureList = [
  {
    icon: '📌',
    title: 'Dashboard Overview',
    description: (
      <>
        Get an at-a-glance summary of attendance metrics with visual charts,
        daily status, recent activity, and important alerts.
      </>
    ),
  },
  {
    icon: '👥',
    title: 'User & Role Management',
    description: (
      <>
        Manage employees, students, teachers, or staff with flexible roles and
        permissions to control access.
      </>
    ),
  },
  {
    icon: '🕒',
    title: 'Attendance Tracking',
    description: (
      <>
        Mark attendance effortlessly—manual entry, bulk update, or automated
        logging through integrated systems.
      </>
    ),
  },
  {
    icon: '🗓️',
    title: 'Leave & Absence Management',
    description: (
      <>
        Track leaves, approvals, holidays, and absences with transparent
        workflows.
      </>
    ),
  },
  {
    icon: '📊',
    title: 'Reports & Insights',
    description: (
      <>
        Generate detailed reports for days, weeks, or months with export options
        (PDF, Excel, CSV).
      </>
    ),
  },
  {
    icon: '🔔',
    title: 'Notifications & Alerts',
    description: (
      <>
        Receive reminders, warnings for irregular activity, missed check-ins, or
        approval requests.
      </>
    ),
  },
];

function WhatsInAttendenz() {
  return (
    <section className={clsx(styles.features, 'padding-vert--lg')}>
      <div className="container">
        <div className="text--center" style={{marginBottom: '4rem'}}>
          <Heading as="h2">What's in Attendenz?</Heading>
          <p>
            Attendenz is a smart, modern attendance-tracking solution designed to
            simplify management, improve accuracy, and give you clear insights
            into your team or classroom.
          </p>
        </div>
        <div className="row">
          {FeatureList.map((props, idx) => (
            <div key={idx} className={clsx('col col--6')} style={{marginBottom: '1.5rem'}}>
              <div className={clsx('card card--full-height', styles.featureCard, 'feature-card')}>
                {props.imgSrc && (
                  <div className="card__image">
                    <img src={props.imgSrc} alt={props.title} style={{objectFit: 'cover', height: '200px'}} />
                  </div>
                )}
                {props.Svg && (
                  <div className="text--center padding-top--lg">
                    <props.Svg className={styles.featureSvg} role="img" />
                  </div>
                )}
                <div className="card__header">
                  <h3>{props.icon} {props.title}</h3>
                </div>
                <div className="card__body">
                  <p>{props.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <WhatsInAttendenz />
        {/* <HomepageFeatures /> */}
      </main>
    </Layout>
  );
}
