/**
 * Author page content, transcribed from Nicolas Tharaud's LinkedIn profile
 * and CV. No invented copy — every entry below comes from those sources.
 */

export type LinkRef = { label: string; url: string }

export type ExperienceItem = {
  org: string
  role: string
  period: string
  location?: string
  description: string
  kind: 'PhD' | 'Internship' | 'Summer School' | 'Volunteer' | 'Other'
  link?: LinkRef
}

export type EducationItem = {
  school: string
  degree: string
  period: string
  detail?: string
}

export type PublicationItem = {
  year: string
  title: string
  detail: string
  link?: LinkRef
}

export const PROFILE = {
  name: 'Nicolas Tharaud',
  role: 'PhD Student in Paleoclimatology (LSCE)',
  location: 'France',
  bio: `My research focuses on past climates, especially the Oligocene and the CO2–temperature relationship. I have also worked on, and remain interested in, water isotopes in Earth System Models. In addition, I am involved in a project that promotes good practices in the use of color within the scientific community, especially in climate science.`,
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nicolas-tharaud-1313ty13/' },
    { label: 'Nicopal', url: 'https://pypi.org/project/nicopal/' },
    { label: 'nicolastharaud', url: 'https://github.com/nicolastharaud' },
  ] as LinkRef[],
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: 'Laboratoire des Sciences du Climat et de l’Environnement (LSCE)',
    role: 'PhD Student in Paleoclimatology',
    period: 'October 2026 – Present',
    location: 'Gif-sur-Yvette, Île-de-France, France',
    description:
      'Understanding the influence of orbital forcing and continental surfaces on the evolution of Earth’s climate during the Oligocene and the Miocene.',
    kind: 'PhD',
  },
  {
    org: 'Universitetet i Bergen (UiB)',
    role: 'Summer School (ACDC)',
    period: 'September 2026',
    location: 'Orsay, Île-de-France, France',
    description:
      'Past Warm Greenhouse Climates of the Cenozoic — Implications for the Future. Also 3 days of discussion with journalists on the topic “Climate and Media”.',
    kind: 'Summer School',
  },
  {
    org: 'PALEOS',
    role: 'Summer School',
    period: 'June – July 2026',
    location: 'Aussois, Auvergne-Rhône-Alpes, France',
    description:
      'Summer school on warm climates of the past and the different ways to approach them (models, proxies…). 1 week.',
    kind: 'Summer School',
  },
  {
    org: 'Laboratoire des Sciences du Climat et de l’Environnement',
    role: 'Research Intern',
    period: 'February – July 2026',
    location: 'Gif-sur-Yvette, Île-de-France, France',
    description:
      'Implementing water isotopes in an Earth System Model (IPSLCM7). First steps to ocean–atmosphere coupling and warm climate simulations.',
    kind: 'Internship',
  },
  {
    org: 'IPSL — Institut Pierre-Simon Laplace',
    role: 'Summer School',
    period: 'July 2025',
    location: 'Ville de Paris, Île-de-France, France',
    description: 'Atmospheric composition and air quality (1 week).',
    kind: 'Summer School',
  },
  {
    org: 'University of Bristol',
    role: 'Research Intern',
    period: 'May – June 2025',
    location: 'Bristol, England, United Kingdom',
    description:
      'Study of Oligocene climate using a model–data comparison approach. Reconstructed sea surface temperatures (SST) and seawater δ¹⁸O using two different methodologies. Explored hypotheses regarding the relationship between atmospheric CO₂ and temperature during this geological period.',
    kind: 'Internship',
  },
  {
    org: 'SDIS 78',
    role: 'Volunteer Firefighter',
    period: 'September 2025 – August 2026',
    location: 'Montigny-le-Bretonneux, Île-de-France, France',
    description: 'Volunteer firefighter/paramedic (emergency assistance).',
    kind: 'Volunteer',
  },
  {
    org: 'Laboratoire des Sciences du Climat et de l’Environnement',
    role: 'Research Intern',
    period: 'April – May 2024',
    location: 'Gif-sur-Yvette, Île-de-France, France',
    description:
      'Study of temperature evolution over the past 65 million years using numerical simulations from different general circulation models. Investigated the relationship between benthic δ¹⁸O, deep-ocean temperature, and global temperature throughout the Cenozoic. Studied the climate of the Oligocene.',
    kind: 'Internship',
  },
  {
    org: 'SDIS 17',
    role: 'Volunteer Firefighter',
    period: 'November 2022 – October 2024',
    location: 'La Rochelle, Nouvelle-Aquitaine, France',
    description: 'Volunteer firefighter/paramedic (emergency assistance).',
    kind: 'Volunteer',
  },
  {
    org: 'LIENSs — La Rochelle Université (CNRS)',
    role: 'Research Intern',
    period: 'June – July 2023',
    location: 'La Rochelle, Nouvelle-Aquitaine, France',
    description:
      'Study of the factors controlling subsidence in the Ganges Delta through numerical modeling. Designed density models to fit data and infer density parameters in this region, by comparing with seismic velocity profiles.',
    link: { label: 'RST 2023 abstract', url: 'https://rst2023-rennes.sciencesconf.org/486964' },
    kind: 'Internship',
  },
  {
    org: 'Institut de Physique du Globe de Paris',
    role: 'Research Intern',
    period: 'June 2022',
    location: 'Paris, Île-de-France, France',
    description:
      'Study of Arctic evolution (temperature, pressure, precipitation…) and the North Atlantic Oscillation (NAO) over the past 40 million years. Analysis of climate simulations using the IPSL-CM5A2 coupled general circulation model.',
    kind: 'Internship',
  },
  {
    org: 'Independent',
    role: 'Geology Intern',
    period: 'June 2019',
    location: 'Reillanne, Provence-Alpes-Côte d’Azur, France',
    description:
      'Hydrogeology internship with an engineer-geologist specialized in wastewater treatment.',
    kind: 'Other',
  },
]

export const EDUCATION: EducationItem[] = [
  {
    school: 'Université Paris-Saclay',
    degree: 'Doctorate (PhD) — Paleoclimatology, Climate Modeling, Water Isotopes',
    period: 'October 2026 – September 2029',
    detail:
      'PhD in Paleoclimatology at the Laboratoire des Sciences du Climat et de l’Environnement (LSCE).',
  },
  {
    school: 'Université Paris-Saclay',
    degree: 'Master 2 — Study of Earth’s Climates (ECLAT), Paleoclimatology track (CLIMEO)',
    period: 'September 2025 – August 2026',
  },
  {
    school: 'Université Paris-Saclay',
    degree: 'Master 1 — STEPE, track “Understanding climate change: from the past to the future”',
    period: 'September 2024 – August 2025',
  },
  {
    school: 'La Rochelle Université',
    degree: 'Bachelor’s degree in Earth Sciences — CMI',
    period: 'September 2021 – August 2024',
    detail:
      'Integrated Master’s Course in Engineering in Geosciences and Geophysics of the Littoral.',
  },
  {
    school: 'Saint-Thomas de Villeneuve High School, Chaville',
    degree: 'High school diploma (Baccalauréat) — Mathematics and Earth and Life Sciences',
    period: '2018 – 2021',
  },
]

export const PUBLICATIONS: PublicationItem[] = [
  {
    year: '2026',
    title: 'Nicopal: Colour palettes for different types of colour vision deficiency',
    detail: 'Tharaud N., in prep — submitted to the Journal of Open Source Software (JOSS).',
  },
  {
    year: '2026',
    title: 'Toward an isotopic ocean–atmosphere coupling in the IPSL model',
    detail: 'Poster — Climats et Impacts.',
  },
  {
    year: '2026',
    title: 'Isotopes de l’oxygène et modèles climatiques',
    detail: 'Oral communication — Multidisciplinary junior conference, Université Paris-Saclay.',
  },
  {
    year: '2025',
    title: 'Reconstructing sea surface temperatures during the Oligocene',
    detail: 'Oral communication — TONIC research group seminar, Bristol (UK).',
  },
  {
    year: '2025',
    title: 'The Oligocene Conundrum',
    detail: 'Video and abstract — Multidisciplinary junior conference, Université Paris-Saclay.',
  },
  {
    year: '2023',
    title:
      'Effect of lithosphere elastic properties on subsidence induced by sediment load in the Ganges Brahmaputra Meghna Delta (Bangladesh)',
    detail: 'Co-author.',
    link: { label: 'HAL', url: 'https://hal.science/hal-04797914v1' },
  },
]

export const LANGUAGES = [
  { language: 'French (Français)', level: 'Native or bilingual' },
  { language: 'English', level: 'Professional working' },
  { language: 'Chinese (中文)', level: 'Elementary' },
]
