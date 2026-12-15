const [{ projects }, { cases }, { profile }] = await Promise.all([
  import('../src/data/projects.ts'),
  import('../src/data/cases.ts'),
  import('../src/data/profile.ts'),
]);

export function buildFacts() {
  return {
    person: `${profile.name}, ${profile.role} and Computer Engineering student at the Federal University of Technology, Minna, class of 2028, in ${profile.location}. CGPA 3.79/5.00. ${profile.certificate} Primary technologies: ${profile.primaryTechnologies.join(', ')}. ${profile.availability}.`,
    contact: { email: profile.email, linkedin: profile.linkedin, github: profile.github },
    experience: [...profile.experience],
    stack: `Primary technologies: ${profile.primaryTechnologies.join(', ')}. Additional tools used across projects: ${profile.additionalTechnologies.join(', ')}.`,
    projects: projects.map((project) => ({
      name: project.title,
      status: project.status,
      kind: project.kind,
      year: project.year,
      summary: project.summary,
      hardestPart: project.hard,
      note: project.note ?? null,
      stack: project.stack,
      live: project.live,
      code: project.repo,
      page: `/work/${project.slug}/`,
      caseStudy: cases[project.slug] ? {
        problem: cases[project.slug].problem,
        decisions: cases[project.slug].decisions,
        results: cases[project.slug].results,
        whatIGotWrong: cases[project.slug].wrong,
        next: cases[project.slug].next,
      } : null,
    })),
  };
}
