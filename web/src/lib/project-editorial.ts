import type {Lang} from './i18n'

interface Editorial {
  summary: string
  status: string
  decision: string
}

const cases: Record<string, Record<Lang, Editorial>> = {
  'tentuplaza-plataforma': {
    es: {
      summary: 'Vendí el proyecto de un campus a medida para TenTuPlaza y lideré producto, gamificación y frontend junto a un equipo con dos desarrolladores de backend.',
      status: 'Desarrollo por fases',
      decision: 'Empecé como consultor externo y traduje las necesidades de la academia en una experiencia que reúne cursos, práctica y progreso. La gamificación formaba parte del diseño del estudio y daba al alumno una forma de seguir su avance.',
    },
    en: {
      summary: 'I sold the custom campus project for TenTuPlaza and led product, gamification and front-end work alongside a team with two back-end developers.',
      status: 'Phased development',
      decision: 'I started as an external consultant and turned the academy’s needs into an experience that brings together courses, practice and progress. Gamification was part of the learning design and gave students a way to see how far they had come.',
    },
  },
  ultracarta: {
    es: {
      summary: 'Cofundé UltraCarta en Ceustack, un producto de cartas digitales para hostelería.',
      status: 'Proyecto pausado',
      decision: 'Nos centramos en lo que cambia durante un servicio. El restaurante podía editar desde el móvil qué platos destacaba y cuáles se habían agotado. El cliente veía esos cambios al abrir la carta desde el QR de la mesa. Presentamos esta propuesta en Alhambra Venture antes de pausar el proyecto.',
    },
    en: {
      summary: 'I co-founded UltraCarta at Ceustack, a digital menu product for hospitality businesses.',
      status: 'Project on hold',
      decision: 'We focused on what changes during service. A restaurant could use a phone to feature a dish or hide one that had sold out. Guests saw the changes when they opened the menu from the table QR code. We presented the concept at Alhambra Venture before putting the project on hold.',
    },
  },
}

export function projectEditorial(slug: string, lang: Lang): Editorial | undefined {
  return cases[slug]?.[lang]
}

const publicExamples = {
  ranquea: {
    url: 'https://miradasceuta.ranquea.com/ranking/general',
    label: {es: 'Ver el ranking de Liga Miradas', en: 'See the Liga Miradas standings'},
    context: {
      es: 'Temporada 2025–2026 · 28 participantes y 8 jornadas',
      en: '2025–2026 season · 28 participants and 8 rounds',
    },
  },
  ultracarta: {
    url: 'https://ultracarta.com/',
    label: {es: 'Ver la propuesta de UltraCarta', en: 'Explore the UltraCarta concept'},
    context: {
      es: 'Ejemplo de edición de la carta durante el servicio',
      en: 'Example of updating the menu during service',
    },
  },
}

export function projectExample(slug: string, lang: Lang) {
  const example = publicExamples[slug as keyof typeof publicExamples]
  if (!example) return
  return {url: example.url, label: example.label[lang], context: example.context[lang]}
}
