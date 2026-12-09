export type PressItem = {
  outlet: string;
  date: string;
  headline: string;
  note: string;
  url: string;
  linkLabel: string;
  logo: string; // path under /img/logo/
};

export const PRESS: PressItem[] = [
  {
    outlet: 'Hoover Institution',
    date: 'Dec 7, 2026',
    headline:
      'Hoover Institution congratulates the 2026 winners of its Distinguished Undergraduate Essay Competition',
    note: 'Coverage of the October 19 award ceremony, including Adam Langshaw’s winning essay on universal healthcare and a photograph of him receiving the award.',
    url: 'https://www.hoover.org/news/hoover-institution-congratulates-2026-winners-distinguished-undergraduate-essay-competition-0',
    linkLabel: 'hoover.org',
    logo: '/img/logo/hooverlogo.svg',
  },
  {
    outlet: 'Hoover Institution',
    date: 'Jul 24, 2026',
    headline:
      'Hoover Institution congratulates the 2026 winners of its Distinguished Undergraduate Essay Competition',
    note: 'Names Adam Langshaw as a winner of the 2026 competition.',
    url: 'https://www.hoover.org/news/hoover-institution-congratulates-2026-winners-distinguished-undergraduate-essay-competition',
    linkLabel: 'hoover.org',
    logo: '/img/logo/hooverlogo.svg',
  },
  {
    outlet: 'IMACS',
    date: 'May 18, 2026',
    headline: 'From Broward County to Stanford: how EMF math builds fluent university-level learners',
    note: 'On the EMF math track Adam came up through.',
    url: 'https://www.imacs.org/how-emf-math-builds-fluent-university-level-learners/',
    linkLabel: 'imacs.org',
    logo: '/img/logo/imacs.png',
  },
  {
    outlet: 'South Florida Sun Sentinel',
    date: 'Jun 19, 2025',
    headline: "Class of 2025: Broward County's high school valedictorians and salutatorians",
    note: 'Listed as salutatorian of Cypress Bay High School, weighted GPA 5.6061.',
    url: 'https://www.sun-sentinel.com/2025/06/19/class-of-2025-broward-countys-high-school-valedictorians-salutatorians/',
    linkLabel: 'sun-sentinel.com',
    logo: '/img/logo/sunsentinel.png',
  },
  {
    outlet: 'Local 10 (WPLG Miami)',
    date: 'May 14, 2025',
    headline: '8 Broward County Public School seniors awarded National Merit Scholarships',
    note: 'Named among the Broward recipients.',
    url: 'https://www.local10.com/news/local/2025/05/14/8-broward-county-public-school-seniors-awarded-national-merit-scholarships/',
    linkLabel: 'local10.com',
    logo: '/img/logo/local10.png',
  },

];
