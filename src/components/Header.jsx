import React from 'react';
import { sections } from '../sections';

export default function Header({ active }) {
  return (
    <header className="header">
      <a className="logo" href="#studio">
        STUDIO N°7
      </a>
      <nav aria-label="Разделы студии">
        {sections.map(({ id, title }) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={active === id ? 'page' : undefined}
          >
            {title}
          </a>
        ))}
      </nav>
      <a className="button header-action" href="#contact">
        Начать
      </a>
    </header>
  );
}
