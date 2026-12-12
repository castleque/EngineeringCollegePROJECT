import {
  Atom,
  Braces,
  CodeXml,
  Container,
  Database,
  GitBranch,
  Palette,
  Terminal,
} from 'lucide-react'

// Технологии взяты из учебного плана: src/data/semesters.js
export const technologies = [
  {
    id: 'python',
    name: 'Python',
    icon: Terminal,
    purpose: 'Первый язык: на нём учатся писать алгоритмы и решать задачи.',
    semester: 1,
  },
  {
    id: 'git',
    name: 'Git',
    icon: GitBranch,
    purpose: 'Хранит историю кода и помогает работать над ним вместе.',
    semester: 1,
  },
  {
    id: 'html',
    name: 'HTML',
    icon: CodeXml,
    purpose: 'Задаёт структуру страницы: заголовки, тексты, ссылки, формы.',
    semester: 1,
  },
  {
    id: 'css',
    name: 'CSS',
    icon: Palette,
    purpose: 'Отвечает за внешний вид: цвета, отступы, вид на телефоне.',
    semester: 1,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: Braces,
    purpose: 'Оживляет страницу: обрабатывает клики и меняет содержимое.',
    semester: 1,
  },
  {
    id: 'react',
    name: 'React',
    icon: Atom,
    purpose: 'Собирает сайт из компонентов. На нём сделан и этот сайт.',
    semester: 2,
  },
  {
    id: 'sql',
    name: 'SQL',
    icon: Database,
    purpose: 'Язык запросов к базе данных: найти, добавить, изменить записи.',
    semester: 2,
  },
  {
    id: 'docker',
    name: 'Docker',
    icon: Container,
    purpose: 'Упаковывает программу, чтобы она одинаково работала на любом сервере.',
    semester: 3,
  },
]
