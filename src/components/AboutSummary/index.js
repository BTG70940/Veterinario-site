import Heading from '@theme/Heading';
import styles from './styles.module.css';

export default function AboutSummary() {
  return (
    <section className={styles.about}>
      <div className="container">
        <div className="row row--align-center">
          <div className="col col--6">
            <Heading as="h2">Sobre a aplicação</Heading>
            <p>
              Uma aplicação simples para clínicas veterinárias gerirem donos,
              animais, consultas, vacinas e pagamentos num único lugar, sem
              papelada e com tudo organizado.
            </p>
          </div>
          <div className="col col--6">
            <div className={styles.imageWrapper}>
              <svg
                className={styles.image}
                viewBox="0 0 200 200"
                role="img"
                aria-label="Ilustração de uma pata e um coração">
                <circle cx="100" cy="100" r="90" fill="#e8f5ee" />
                <g fill="#2e8555">
                  <ellipse cx="50" cy="80" rx="13" ry="16" />
                  <ellipse cx="78" cy="55" rx="13" ry="18" />
                  <ellipse cx="112" cy="55" rx="13" ry="18" />
                  <ellipse cx="140" cy="80" rx="13" ry="16" />
                  <ellipse cx="95" cy="128" rx="34" ry="28" />
                </g>
                <path
                  d="M150 150 C150 138 136 134 130 143 C124 134 110 138 110 150 C110 165 130 176 130 176 C130 176 150 165 150 150 Z"
                  fill="#ff6b6b"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}