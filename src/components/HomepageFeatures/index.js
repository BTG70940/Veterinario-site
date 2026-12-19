import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Donos e animais',
    description: (
      <>
        Registo de tutores e das suas fichas de animais, com dados de contacto e histórico associado.
      </>
    ),
  },
  {
    title: 'Marcação de consultas',
    description: (
      <>
        Agendamento de consultas por animal e por veterinário, com visão clara da agenda.
      </>
    ),
  },
  {
    title: 'Vacinas e histórico',
    description: (
      <>
        Registo de vacinas, datas de próxima toma e histórico clínico de cada animal.
      </>
    ),
  },
  {
    title: 'Pagamentos',
    description: (
      <>
        Registo de faturas e pagamentos associados a cada consulta ou tratamento.
      </>
    ),
  },
];

function Feature({title, description}) {
  return (
    <div className={clsx('col col--3')}>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}