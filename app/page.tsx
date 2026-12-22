import styles from "./page.module.css";

const GITHUB_URL = "https://github.com/MrJean";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.heading}>
          Hi, I&apos;m Jan. An AI enabled frontend engineer now running my own
          dark factory.
        </h1>
      </main>
      <footer className={styles.footer}>
        <a href={GITHUB_URL} className={styles.link}>
          GitHub
        </a>
      </footer>
    </div>
  );
}
