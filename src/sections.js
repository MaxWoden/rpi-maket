export const sections = [
  { id: 'studio', title: 'Студия' },
  {
    id: 'projects',
    title: 'Проекты',
    text: 'Здесь появится каталог работ студии.',
  },
  {
    id: 'approach',
    title: 'Подход',
    text: 'Каждый проект начинается с идеи. Затем мы собираем прототип и проверяем детали.',
  },
  {
    id: 'team',
    title: 'Команда',
    text: 'Здесь мы познакомим вас с дизайнерами студии.',
  },
  {
    id: 'notes',
    title: 'Заметки',
    text: 'Здесь появятся заметки о дизайне и нашей работе.',
  },
  {
    id: 'contact',
    title: 'Написать',
    text: 'Здесь появятся контакты для обсуждения нового проекта.',
  },
];

export function currentSection() {
  const id = window.location.hash.slice(1);
  return sections.find((section) => section.id === id) ?? sections[0];
}
