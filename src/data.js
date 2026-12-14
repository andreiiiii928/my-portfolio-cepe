import photo from './assets/me.jpg'
import pasked from './assets/pasked.jpg'
import buttons from './assets/buttons.jpg'
import player from './assets/player.jpg'
import textfield from './assets/textfield.jpg'

export const profile = {
  photo,
  name: 'Andrei Sebastiane G. Cepe',
  role: '2nd-year IT student, Asia Pacific College',
  tagline: 'You Only Live Once',
  github: 'andreiiiii928',
  email: 'andreisebastianecepe@gmail.com',
  linkedin: 'https://www.linkedin.com/in/andrei-sebastiane-cepe-0a7634382/',
}

export const skills = [
  { group: 'Technical', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Flutter', 'MySQL', 'Troubleshooting'] },
  { group: 'Tools', items: ['VS Code', 'Git', 'Figma', 'MySQL Workbench'] },
  { group: 'Soft skills', items: ['Problem solving', 'Teamwork', 'Communication'] },
]

export const projects = [
  { id: 1, title: 'Pa-sked', category: 'Design', tags: ['Figma', 'UI/UX'], image: pasked,
    link: 'https://www.figma.com/make/X4pgHZXRO7YALrg2ANgn9X/Pa-sked?t=iGLDFDFhO9AaMjLM-1&code-node-id=0-6',
    description: 'A mobile app concept for finding and booking sports courts.' },
  { id: 2, title: 'Flutter Buttons', category: 'Mobile', tags: ['Flutter'], image: buttons, link: '#',
    description: 'A basketball-themed screen showing eight Flutter button types.' },
  { id: 3, title: 'Player Profile', category: 'Mobile', tags: ['Flutter'], image: player, link: '#',
    description: 'A game-style account form with input validation.' },
  { id: 4, title: 'TextField Login', category: 'Mobile', tags: ['Flutter'], image: textfield, link: '#',
    description: 'An adventure-themed sign-in screen using Flutter TextFields.' },
  { id: 5, title: 'Mini Expense Tracker', category: 'Web', tags: ['JavaScript'], link: '#',
    description: 'Add expenses, filter them by category and see the total.' },
]
