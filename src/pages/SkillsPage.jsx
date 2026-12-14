import { Skills } from '../sections/Skills';

export function SkillsPage({ hoveredSkill, setHoveredSkill }) {
  return (
    <div className="pt-4">
      <Skills hoveredSkill={hoveredSkill} setHoveredSkill={setHoveredSkill} />
    </div>
  );
}