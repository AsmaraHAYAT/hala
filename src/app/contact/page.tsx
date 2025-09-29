'use client'
import Image from 'next/image'

const Contact = () => {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>
        Want to share your travel stories or ask questions?
        Email us at <strong>hello@naturewonders.com</strong>.
      </p>
      <Image
        src="/img.png"
        alt="Contact Nature Wonders"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default Contact
