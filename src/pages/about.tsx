import Layout from '../components/layout';
import styles from '../components/layout.module.css';

export default function About() {
  return (
    <Layout>
      <h1>Thông tin cá nhân</h1>
      
      <div className={styles.profileCard}>
        <h2>Lê Văn Công Nguyên</h2>
        <p><strong>Tên ngắn:</strong> Công Nguyên</p>
        <p><strong>Mã số sinh viên:</strong> 24020006</p>
        <p><strong>Khoa:</strong> Computer Science and Engineering (CSE)</p>
        
        <h3>Liên hệ</h3>
        <ul>
          <li>
            <strong>Email:</strong>{' '}
            <a href="mailto:nguyendangban0605@gmail.com">nguyendangban0605@gmail.com</a>
          </li>
          <li>
            <strong>GitHub:</strong>{' '}
            <a href="https://github.com/nguyendangban0605-beep/nguyendangban0605.github.io" target="_blank" rel="noopener noreferrer">
              github.com/nguyendangban0605-beep
            </a>
          </li>
          <li>
            <strong>LinkedIn:</strong>{' '}
            <a href="https://www.linkedin.com/in/nguy%C3%AAn-l%C3%AA-67b667406/?_l=en_US" target="_blank" rel="noopener noreferrer">
              Lê Nguyên
            </a>
          </li>
        </ul>
      </div>

      <section className={styles.aboutSection}>
        <h3>Về dự án này</h3>
        <p>
          Đây là Lab 5 Part 1: Xây blog tĩnh bằng <strong>Next.js Pages Router</strong>.
        </p>
        <p>Các công nghệ sử dụng:</p>
        <ul>
          <li>Next.js Pages Router</li>
          <li>TypeScript</li>
          <li>Markdown + gray-matter</li>
          <li>Remark (chuyển Markdown → HTML)</li>
          <li>date-fns (xử lý ngày tháng)</li>
          <li>CSS Modules</li>
        </ul>
      </section>
    </Layout>
  );
}
