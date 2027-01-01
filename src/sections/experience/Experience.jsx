import React from 'react';
import styles from './Experience.module.scss';
import { roles } from '../../data/experience';

function Points({ items }) {
  return (
    <ul className={styles.points}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <h2>Experience</h2>

      <ol className={styles.roles}>
        {roles.map((role) => (
          <li key={role.company} className={styles.role} data-aos="fade-up">
            <p className={styles.period}>{role.period}</p>
            <div>
              <h3>
                {role.title} <span>{role.company}</span>
              </h3>
              {role.context && <p className={styles.context}>{role.context}</p>}
              {role.points && <Points items={role.points} />}
              {role.products?.map((product) => (
                <div key={product.name} className={styles.product}>
                  <h4>
                    {product.name} <span>{product.summary}</span>
                  </h4>
                  <Points items={product.points} />
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.origin}>
        <h3>How I started</h3>
        <p>
          I wrote my first C programs in 2016, then spent 2018 building IoT projects with Raspberry
          Pi and Arduino. In 2020 I launched my first full stack product, a blog and Q&amp;A platform,
          and started my own consultancy.
        </p>
        <p className={styles.education}>
          B.E. in Computer Science, CGPA 8.56 / 10. Deogiri Institute of Engineering and Management
          Studies, Aurangabad.
        </p>
      </div>
    </section>
  );
}
