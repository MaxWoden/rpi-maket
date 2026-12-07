import React from 'react';

const stages = ['Идея', 'Подход', 'Результат'];

export default function Studio() {
  return (
    <>
      <section className="hero" aria-labelledby="studio-heading">
        <div className="intro">
          <p className="eyebrow">Пространство для нового</p>
          <h1 id="studio-heading">
            Вдохновение
            <br />в каждой детали
          </h1>
          <p className="description">
            Откройте новые направления и познакомьтесь с тем, что мы подготовили
            для вас.
          </p>
          <a className="button catalog" href="#projects">
            Открыть каталог
          </a>
        </div>
        <div className="art" aria-hidden="true">
          <div className="art-panel" />
        </div>
      </section>
      <ol className="stages" aria-label="Этапы работы">
        {stages.map((stage, index) => (
          <li key={stage}>
            <span aria-hidden="true">0{index + 1}</span>
            {stage}
          </li>
        ))}
      </ol>
    </>
  );
}
