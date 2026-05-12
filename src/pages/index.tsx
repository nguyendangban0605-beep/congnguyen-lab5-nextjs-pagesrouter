import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/layout';
import Date from '../components/date';
import styles from '../components/layout.module.css';
import { getSortedPostsData, PostMetaData } from '../../lib/posts';

type HomeProps = {
  allPostsData: PostMetaData[];
};

export default function Home({ allPostsData }: HomeProps) {
  return (
    <Layout home>
      <Head>
        <title>Lab 5 Part 1 | Blog tĩnh</title>
      </Head>
      <section className={styles.homeIntro}>
        <h2>Chào mừng 👋</h2>
        <p className={styles.personalIntro}>
          Tôi là <strong>Lê Văn Công Nguyên</strong> (Công Nguyên), sinh viên khóa CSE, mã số <strong>24020006</strong>.
        </p>
        <p>
          Đây là blog demo được xây dựng bằng <strong>Next.js Pages Router</strong>, Markdown và các công nghệ web hiện đại.
        </p>
        <p>
          Bạn có thể xem{' '}
          <Link href="/about" className={styles.blogLink}>
            thông tin cá nhân
          </Link>
          {' '}hoặc{' '}
          <Link href="/api/profile" className={styles.blogLink}>
            API profile
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>📝 Danh sách bài viết</h2>
        <ul className={styles.blogList}>
          {allPostsData.map(({ id, date, title }) => (
            <li key={id} className={styles.blogListItem}>
              <Link href={`/posts/${id}`} className={styles.blogLink}>
                {title}
              </Link>
              <div className={styles.postMeta}>
                <Date dateString={date} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}
