import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Studio from './components/Studio';
import { currentSection } from './sections';

export default function App() {
  const [section, setSection] = useState(currentSection);

  useEffect(() => {
    const onNavigate = () => setSection(currentSection());
    window.addEventListener('hashchange', onNavigate);
    return () => window.removeEventListener('hashchange', onNavigate);
  }, []);

  useEffect(() => {
    document.title = section.title + ' · STUDIO N°7';
  }, [section]);

  return (
    <div className="page">
      <Header active={section.id} />
      <main>
        {section.id === 'studio' ? (
          <Studio />
        ) : (
          <section className="section-page">
            <h1>{section.title}</h1>
            <p>{section.text}</p>
            <a className="back" href="#studio">
              Вернуться в студию
            </a>
          </section>
        )}
      </main>
      <footer>Вариант 08 &nbsp;/&nbsp; 30</footer>
    </div>
  );
}
