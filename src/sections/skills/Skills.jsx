import React from 'react';
import styles from './Skills.module.scss';
import { skillGroups } from '../../data/skills';

export default function Skills() {
  return (
    <section id="skills" className={styles.skillsParent}>
      <h2>What I work with</h2>

      <div className={styles.groups}>
        {skillGroups.map((group) => (
          <div key={group.name} className={group.featured ? styles.featuredGroup : styles.group}>
            <h3>{group.name}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
