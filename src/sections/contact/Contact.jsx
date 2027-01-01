import React from 'react'
import styles from './Contact.module.scss'
import Gmail from '../../assets/contact-icons/gmail.svg?url'
import LinkedIn from '../../assets/contact-icons/linkedin.svg?url'
import Instagram from '../../assets/contact-icons/instagram.svg?url'

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
        <h2>Get in touch</h2>
        <p>I’m based in Pune, India, and open to relocation. LinkedIn or email is the quickest way to reach me.</p>

        <div className={styles.contactIcons}>
            <a href="https://www.linkedin.com/in/sharjeelsktg/" target="_blank" rel="noreferrer">
                <img src={LinkedIn} alt="linkedin" />
            </a>
            <a href="https://www.instagram.com/sharjeel_sk_/" target="_blank" rel="noreferrer">
                <img src={Instagram} alt="instagram" />
            </a>
            <a href="mailto:sharjeelarts@gmail.com" target="_blank" rel="noreferrer">
                <img src={Gmail} alt="gmail" />
            </a>
        </div>
    </section>
  )
}
