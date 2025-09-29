'use client'
import Image from 'next/image'

const Home = () => {
  return (
    <div>
      <h1>Welcome to Nature Wonders</h1>
      <p>
        Explore breathtaking mountains, forests, rivers and wildlife.
        Get inspired to protect our planet and travel responsibly.
      </p>
      <Image
        src="/img.jpg"
        alt="Nature Wonders hero"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default Home
