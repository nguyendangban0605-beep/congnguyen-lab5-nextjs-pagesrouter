import Link from 'next/link'
import Head from 'next/head'

export default function Home() {
  return (
    <div style={{ padding: '20px' }}>
      <Head>
        <title>Lab 5 - Home</title>
      </Head>
      <h1>Chào mừng đến với Lab 5 Part 1</h1>
      <p>
        Xem bài viết đầu tiên của tôi tại: 
        <Link href="/posts/first-post" style={{ color: 'blue', marginLeft: '5px' }}>
          đây
        </Link>
      </p>
    </div>
  )
}