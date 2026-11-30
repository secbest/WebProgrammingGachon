// Sample course data (instructors and descriptions are made up for the exercise).
// The first three entries are the ones given in the practice challenge; two more make the required list of 5.
export const courses = [
  {
    id: 1,
    title: 'Web Programming',
    instructor: 'Dr. Toshpulatov',
    credits: 3,
    level: 'Intermediate',
    description: 'Build interactive websites with HTML, CSS, JavaScript and React: components, state, effects, forms and routing.',
    topics: ['HTML & CSS', 'JavaScript', 'React state & effects', 'Forms', 'React Router'],
  },
  {
    id: 2,
    title: 'Database Systems',
    instructor: 'Dr. Kim',
    credits: 3,
    level: 'Intermediate',
    description: 'Design relational databases and query them with SQL, from entity-relationship models to transactions.',
    topics: ['ER modelling', 'SQL queries', 'Normalisation', 'Transactions'],
  },
  {
    id: 3,
    title: 'Mobile App Dev',
    instructor: 'Dr. Lee',
    credits: 2,
    level: 'Beginner',
    description: 'A short introduction to building mobile apps: screens, navigation, lists and calling a web API.',
    topics: ['App structure', 'Navigation', 'Lists & forms', 'Calling APIs'],
  },
  {
    id: 4,
    title: 'Operating Systems',
    instructor: 'Dr. Park',
    credits: 3,
    level: 'Advanced',
    description: 'How an operating system manages processes, memory and files, with hands-on scheduling exercises.',
    topics: ['Processes & threads', 'Scheduling', 'Memory management', 'File systems'],
  },
  {
    id: 5,
    title: 'Machine Learning Programming',
    instructor: 'Dr. Choi',
    credits: 3,
    level: 'Advanced',
    description: 'Train and evaluate simple machine learning models in Python, from data cleaning to model comparison.',
    topics: ['Data cleaning', 'Regression & classification', 'Evaluation', 'Python tooling'],
  },
]

export const creditOptions = [...new Set(courses.map((c) => c.credits))].sort((a, b) => a - b)
