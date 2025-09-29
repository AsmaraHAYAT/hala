'use client'
import Image from 'next/image'

const About = () => {
  return (
    <div>
      <h1>About Nature Wonders</h1>
      <p>
        Nature Wonders shares authentic stories, guides and images of
        Earth’s most beautiful destinations to encourage sustainable tourism.
      </p>
      <Image
        src="/nature.jpeg"
        alt="About Nature Wonders"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default About
