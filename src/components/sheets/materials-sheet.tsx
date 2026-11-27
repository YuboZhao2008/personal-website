import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { buildSkillIndex, projectsForSkill } from "@/lib/skills/bom";
import { Sheet } from "@/components/pad/sheet";
import { BomTables, type BomGroup } from "@/components/figures/bom-tables";

function bomGroups(): readonly BomGroup[] {
  const index = buildSkillIndex(projects);
  const numberOf = new Map(projects.map((p) => [p.id, p.number]));
  return profile.skillGroups.map((group, groupIndex) => ({
    id: group.id,
    title: group.title,
    context: group.context,
    items: [...group.core, ...group.additional].map((skill, i) => ({
      item: `${String.fromCharCode(65 + groupIndex)}${i + 1}`,
      skill,
      core: i < group.core.length,
      usedIn: projectsForSkill(index, skill)
        .map((id) => numberOf.get(id))
        .filter((n): n is number => typeof n === "number"),
    })),
  }));
}

export function MaterialsSheet() {
  const problems = projects.map((p) => ({ number: p.number, title: p.title }));
  return (
    <Sheet id="materials" title="Bill of materials">
      <BomTables groups={bomGroups()} problems={problems} />
    </Sheet>
  );
}
