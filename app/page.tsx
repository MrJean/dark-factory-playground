import styles from "./page.module.css";

const GITHUB_URL = "https://github.com/MrJean";
const DARK_FACTORY_URL = "https://mrjean.github.io/dark-factory-view/";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.heading}>
          Hi, I&apos;m Jan. An AI enabled frontend engineer now running my own
          dark factory.
        </h1>
        <section className={styles.projects} aria-labelledby="projects-heading">
          <h2 id="projects-heading" className={styles.projectsHeading}>
            Projects
          </h2>
          <ul className={styles.projectList}>
            <li>
              <article className={styles.project}>
                <h3 className={styles.projectTitle}>Dark Factory</h3>
                <p className={styles.projectDescription}>
                  A live, animated view of my autonomous software factory, where
                  AI agents triage, build, review, test and deploy tickets on
                  GitHub.
                </p>
                <a href={DARK_FACTORY_URL} className={styles.link}>
                  View the factory
                </a>
              </article>
            </li>
          </ul>
        </section>
      </main>
      <footer className={styles.footer}>
        <a href={GITHUB_URL} className={styles.link}>
          GitHub
        </a>
      </footer>
    </div>
  );
}
