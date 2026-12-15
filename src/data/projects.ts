import proyectoUnoIMG from '@/assets/images/projects/proyectoUno-IMG.png'

export interface Project {
  id: string
  image: string
  technologies: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'OdinRecipes',
    image: proyectoUnoIMG,
    technologies: ['Vue 3', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/MustaBlondie/odin-recipes',
    demo: 'https://mustablondie.github.io/odin-recipes/index.html',
  },
  {
    id: 'OdinRecipes',
    image: proyectoUnoIMG,
    technologies: ['Vue 3', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/MustaBlondie/odin-recipes',
    demo: 'https://mustablondie.github.io/odin-recipes/index.html',
  },
  {
    id: 'OdinRecipes',
    image: proyectoUnoIMG,
    technologies: ['Vue 3', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/MustaBlondie/odin-recipes',
    demo: 'https://mustablondie.github.io/odin-recipes/index.html',
  },
  {
    id: 'OdinRecipes',
    image: proyectoUnoIMG,
    technologies: ['Vue 3', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/MustaBlondie/odin-recipes',
    demo: 'https://mustablondie.github.io/odin-recipes/index.html',
  },
]
