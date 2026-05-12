import Head from "next/head";
import Link from "next/link";
import styles from "./layout.module.css";

type LayoutProps = {
  children: React.ReactNode;
  home?: boolean;
};

export default function Layout({ children, home }: LayoutProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <Link href="/" className={styles.logo}>
            BLOG
          </Link>
          <div className={styles.navLinks}>
            <Link href="/" className={styles.navLink}>
              Home
            </Link>
            <Link href="/about" className={styles.navLink}>
              About
            </Link>
          </div>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.container}>{children}</div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerContent}>
            <div>
              <h4>Lê Văn Công Nguyên</h4>
              <p>CSE - 24020006</p>
            </div>
            <div className={styles.footerLinks}>
              <a href="https://github.com/nguyendangban0605-beep" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/nguy%C3%AAn-l%C3%AA-67b667406/?_l=en_US" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="mailto:nguyendangban0605@gmail.com">Email</a>
            </div>
          </div>
          <p className={styles.copyright}>© 2026 Lê Văn Công Nguyên. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
