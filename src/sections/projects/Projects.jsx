import React from 'react';
import styles from './Projects.module.scss';
import { featuredProjects, otherProjects } from '../../data/projects';

function FeaturedProject({ project }) {
  return (
    <article className={styles.featuredProject}>
      <div className={styles.featuredTop}>
        <div className={styles.featuredVisual}>
          {project.video ? (
            <video
              src={project.video.src}
              poster={project.video.poster}
              aria-label={project.video.label}
              controls
              muted
              loop
              playsInline
              preload="none"
            />
          ) : (
            <img src={project.image.src} alt={project.image.alt} loading="lazy" />
          )}
        </div>

        <div className={styles.featuredContent}>
          <span className={styles.projectBadge}>{project.category}</span>
          <h3>{project.name}</h3>
          <p className={styles.stack}>{project.stack}</p>
          <p className={styles.description}>{project.description}</p>

          <ul className={styles.stats}>
            {project.stats.map((stat) => (
              <li key={stat}>{stat}</li>
            ))}
          </ul>
        </div>
      </div>

      {project.highlights && (
        <div className={styles.walkthrough}>
          <dl>
            {project.highlights.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
          <img src={project.still.src} alt={project.still.alt} loading="lazy" />
        </div>
      )}

      {project.followUp && (
        <div className={styles.followUp}>
          <h4>{project.followUp.title}</h4>
          <p>{project.followUp.text}</p>
          <dl>
            {project.followUp.points.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.followUpLinks}>
            <a className={styles.projectLink} href={project.followUp.link.url} target="_blank" rel="noreferrer">
              {project.followUp.link.label}
            </a>
            <a href={project.followUp.source.url} target="_blank" rel="noreferrer">
              {project.followUp.source.label}
            </a>
          </div>
          <p className={styles.note}>{project.followUp.note}</p>
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className={styles.projectParent}>
      <div className={styles.sectionHeader}>
        <h2>Projects</h2>
        <p className={styles.sectionDescription}>
          Two products I led from architecture to production, followed by earlier work.
        </p>
      </div>

      {featuredProjects.map((project) => (
        <FeaturedProject key={project.name} project={project} />
      ))}

      <div className={styles.projectGrid}>
        {otherProjects.map((project) => (
          <a
            key={project.name}
            className={styles.projectCard}
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            <img src={project.image} alt="" loading="lazy" />
            <div className={styles.cardBody}>
              <span className={styles.projectBadge}>{project.category}</span>
              <h3>{project.name}</h3>
              <p className={styles.stack}>{project.stack}</p>
              <p className={styles.description}>{project.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
