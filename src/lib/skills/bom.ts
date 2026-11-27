export function normalizeSkill(name: string): string {
  return name.toLowerCase().trim().replace(/\s+/g, " ").replace(/\s*\/\s*/g, "/");
}

export function buildSkillIndex(
  projects: readonly { readonly id: string; readonly tags: readonly string[] }[],
): ReadonlyMap<string, readonly string[]> {
  const index = new Map<string, readonly string[]>();
  for (const project of projects) {
    for (const tag of project.tags) {
      const key = normalizeSkill(tag);
      const ids = index.get(key) ?? [];
      if (!ids.includes(project.id)) index.set(key, [...ids, project.id]);
    }
  }
  return index;
}

export function projectsForSkill(index: ReadonlyMap<string, readonly string[]>, skill: string): readonly string[] {
  return index.get(normalizeSkill(skill)) ?? [];
}
