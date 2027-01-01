import React from 'react';
import styles from './Navbar.module.scss';

const navItems = [
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Writing', href: '/writing/', writing: true },
  { label: 'Resources', href: '/resources/' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar({ showWriting, path = '/' }) {
  // Highlight the page you are on. On the homepage, point people to the projects.
  const isActive = (href) => (path === '/' ? href === '/#projects' : !href.includes('#') && path.startsWith(href));
  const items = navItems.filter((item) => showWriting || !item.writing);

  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Primary navigation">
        <a className={styles.brand} href="/">
          <img src="/favicon.svg" alt="" />
          Sharjeel Shaikh
        </a>

        <div className={styles.navLinks}>
          {items.map((item) => (
            <a
              key={item.href}
              className={isActive(item.href) ? styles.projectsLink : styles.navLink}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
