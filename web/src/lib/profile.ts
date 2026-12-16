import type {Experience} from './queries'

export function profileExperiences(experiences: Experience[]): Experience[] {
  return experiences.flatMap((experience) => {
    switch (experience._id) {
      case 'experience-tentuplaza':
        return [
          {
            ...experience,
            role: {es: 'Head of Product & Digital Growth', en: 'Head of Product & Digital Growth'},
            type: 'fulltime',
            startDate: '11/2026',
            endDate: undefined,
            modality: {es: 'Equipo interno', en: 'In-house'},
            summary: {
              es: 'Dirijo producto y crecimiento digital junto al CEO. Coordino la edición de contenidos y la adquisición de pago, y desarrollé TenTuControl para unificar datos, automatizar tareas y supervisar cambios web.',
              en: 'I lead product and digital growth alongside the CEO. I coordinate content production and paid acquisition, and built TenTuControl to bring data together, automate tasks and oversee website changes.',
            },
            bullets: [
              {es: 'Diseño recorridos de captación desde campañas y WhatsApp hasta la matrícula, con trazabilidad en el CRM.', en: 'I design acquisition journeys from campaigns and WhatsApp through to enrolment, with CRM tracking.'},
              {es: 'Desarrollé agentes en Claude y un conector web con previsualización y aprobación humana.', en: 'I built agents in Claude and a web connector with previews and human approval.'},
            ],
          },
          {
            ...experience,
            _id: 'experience-tentuplaza-consulting',
            role: {es: 'Consultor independiente en producto digital', en: 'Independent Product & Digital Consultant'},
            type: 'freelance',
            startDate: '11/2025',
            endDate: '10/2026',
            modality: {es: 'Consultoría externa', en: 'External consultancy'},
            summary: {
              es: 'Vendí y definí el campus a medida. Lideré alcance, UX/UI, gamificación y frontend, coordiné a dos desarrolladores backend y dirigí el rediseño de la web corporativa.',
              en: 'I sold and scoped the custom campus project. I led scope, UX/UI, gamification and front-end development, coordinated two back-end developers and led the corporate website redesign.',
            },
            bullets: [
              {es: 'Definí el roadmap del campus y supervisé la calidad de las entregas.', en: 'I defined the campus roadmap and oversaw delivery quality.'},
              {es: 'Coordiné SEO, contenidos y adquisición de pago en el trabajo de marketing digital.', en: 'I coordinated SEO, content and paid acquisition for digital marketing.'},
            ],
          },
        ]
      case 'experience-ceustack':
        return {
          ...experience,
          role: {es: 'Cofundador y responsable de producto', en: 'Co-founder & Product Lead'},
          startDate: '2025',
          modality: {es: 'Proyecto propio en paralelo', en: 'Venture alongside consulting and employment'},
          summary: {
            es: 'Cofundé Ceustack y desarrollé Ranquea y UltraCarta. Trabajé en validación, estrategia, diseño, desarrollo y comercialización, con el apoyo de Ceuta Open Future.',
            en: 'I co-founded Ceustack and developed Ranquea and UltraCarta, working across validation, strategy, design, development and go-to-market with support from Ceuta Open Future.',
          },
          bullets: [
            {es: 'Ranquea convirtió una colaboración con Miradas de Ceuta en un producto de ligas fotográficas para clubes y asociaciones.', en: 'Ranquea turned a collaboration with Miradas de Ceuta into a photography league product for clubs and associations.'},
            {es: 'UltraCarta exploró la gestión e importación de cartas de hostelería con IA. Su desarrollo está pausado.', en: 'UltraCarta explored AI-assisted menu import and management for restaurants. Development is on hold.'},
          ],
        }
      case 'experience-auraprods':
        return {
          ...experience,
          startDate: '11/2024',
          endDate: '11/2025',
          modality: {es: 'Jornada parcial', en: 'Part-time'},
          summary: {
            es: 'Rediseñé la web de una escuela de 3D y producción audiovisual con más de 14.000 alumnos. Diseñé desde cero su campus y el sistema de gamificación con puntos, rangos y retos.',
            en: 'I redesigned the website for a 3D and audiovisual production school with over 14,000 students. I designed its learning platform from scratch, including a system of points, ranks and challenges.',
          },
        }
      case 'experience-esperando-render':
        return []
      case 'experience-iurban':
        return {...experience, startDate: '09/2023', endDate: '10/2024'}
      case 'experience-consultor-independiente':
        return {...experience, startDate: '2025', endDate: '2026'}
      default:
        return experience
    }
  })
}
