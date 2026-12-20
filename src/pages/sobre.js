import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './sobre.module.css';

export default function Sobre() {
  return (
    <Layout
      title="Sobre"
      description="A história da equipa de estudantes que criou a aplicação para clínicas veterinárias.">
      <header className={styles.hero}>
        <div className="container">
          <Heading as="h1" className={styles.titulo}>
            Nascemos numa sala de aula em Faro
          </Heading>
          <p className={styles.subtitulo}>
            Uma ideia de estudantes da Universidade do Algarve que se tornou
            uma ferramenta usada no dia a dia de uma clínica veterinária.
          </p>
          <img
            className={styles.fotoHero}
            src="img/sobre/uni.jpg"
            alt="ISE no campus da Penha da UALG"
          />
        </div>
      </header>

      <main className="container">
        <section className={styles.bloco}>
          <div className={styles.texto}>
            <Heading as="h2">Como começou</Heading>
            <p>
              Tudo começou durante um trabalho de grupo. Um dos colegas tinha
              uma tia que trabalhava numa clínica de animais e contava as
              dificuldades de manter fichas, consultas e vacinas em papel e em
              folhas de cálculo espalhadas. Decidimos transformar esse problema
              num projeto a sério.
            </p>
          </div>
          <div className={styles.imagem}>
            <img
              className={styles.foto}
              src="img/sobre/equipa.png"
              alt="Equipa de trabalho"
            />
          </div>
        </section>

        <section className={styles.bloco + ' ' + styles.inverso}>
          <div className={styles.texto}>
            <Heading as="h2">A equipa</Heading>
            <p>
              Éramos quatro colegas com formações complementares: programação,
              design, bases de dados e comunicação. Cada um trouxe uma parte
              da solução, e passámos muitas tardes a discutir como tornar a
              aplicação simples para quem não é da área informática.
            </p>
          </div>
          <div className={styles.imagem}>
            <img
              className={styles.foto}
              src="img/sobre/trabalho-pc.webp"
              alt="Trabalhando no computador"
            />
          </div>
        </section>

        <section className={styles.bloco}>
          <div className={styles.texto}>
            <Heading as="h2">Da sala de aula à clínica</Heading>
            <p>
              Mostrámos a primeira versão à clínica, que nos deu um feedback
              honesto: algumas funcionalidades estavam certas, outras
              precisavam de ser repensadas. Essa conversa mudou a aplicação
              por completo e fez-nos perceber que um bom software nasce de
              quem o usa.
            </p>
          </div>
          <div className={styles.imagem}>
            <img
              className={styles.foto}
              src="img/sobre/veterinario.jpg"
              alt="Clinica veterinária"
            />
          </div>
        </section>

        <section className={styles.valores}>
          <Heading as="h2">O que nos guia</Heading>
          <div className="row">
            <div className="col col--4">
              <h3>Simplicidade</h3>
              <p>Menos cliques e menos papel para a equipa da clínica.</p>
            </div>
            <div className="col col--4">
              <h3>Cuidado</h3>
              <p>Os dados dos animais e dos donos são tratados com seriedade.</p>
            </div>
            <div className="col col--4">
              <h3>Aprendizagem</h3>
              <p>Continuamos a aprender com cada utilizador.</p>
            </div>
          </div>
        </section>

        <section className={styles.fecho}>
          <Heading as="h2">Quer fazer parte da história?</Heading>
          <p>
            Se a sua clínica precisa de organizar melhor o dia a dia, fale
            connosco pela página de <a href="/contactos">contactos</a>.
          </p>
        </section>

        <p className={styles.aviso}>
          Esta história é fictícia e foi criada para apresentar o projeto.
        </p>
      </main>
    </Layout>
  );
}