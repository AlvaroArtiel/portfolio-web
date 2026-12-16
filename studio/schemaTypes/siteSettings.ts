import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Ajustes del sitio',
  type: 'document',
  fields: [
    defineField({
      name: 'useUpdatedHomeCopy',
      title: 'Usar los textos de portada de Sanity',
      description: 'Actívalo tras actualizar el hero, la presentación y los metadatos en ambos idiomas. Mientras tanto se usa la nueva presentación incluida en la web.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({name: 'heroTitle', title: 'Título hero', type: 'localeString'}),
    defineField({name: 'heroSubtitle', title: 'Subtítulo hero', type: 'localeString'}),
    defineField({name: 'about', title: 'Sobre mí', type: 'localeText'}),
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({
      name: 'socials',
      title: 'Redes sociales',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'social',
          fields: [
            {name: 'label', title: 'Etiqueta', type: 'string'},
            {name: 'url', title: 'URL', type: 'url'},
            {name: 'visible', title: 'Visible', type: 'boolean', initialValue: true},
          ],
        },
      ],
    }),
    defineField({name: 'cvPdf', title: 'CV (PDF)', type: 'file'}),
    defineField({
      name: 'cvSkillGroups',
      title: 'CV — aptitudes agrupadas',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'skillGroup',
          fields: [
            {name: 'label', title: 'Grupo', type: 'localeString'},
            {name: 'items', title: 'Aptitudes', type: 'array', of: [{type: 'string'}]},
          ],
        },
      ],
    }),
    defineField({name: 'cvLanguages', title: 'CV — idiomas', type: 'localeString'}),
    defineField({name: 'seoTitle', title: 'Título SEO', type: 'localeString'}),
    defineField({name: 'seoDescription', title: 'Descripción SEO', type: 'localeString'}),
  ],
})
