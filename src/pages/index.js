import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import AboutSummary from '@site/src/components/AboutSummary';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          Clínica Veterinária
        </Heading>
        <p className="hero__subtitle">
          Gestão de donos, animais, consultas, vacinas e pagamentos num só sítio.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/intro">
            Começar
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title="Início"
      description="Documentação da aplicação de gestão veterinária">
      <HomepageHeader />
      <main>
        <AboutSummary />
        <h2 className={styles.sectionTitle}>As funcionalidades da nossa aplicação</h2>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}