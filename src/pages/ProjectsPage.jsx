import { Projects } from '../sections/Projects';

export function ProjectsPage({
  activeCategory,
  setActiveCategory,
  hoveredSkill,
  navigate
}) {
  return (
    <div className="pt-4">
      <Projects
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        hoveredSkill={hoveredSkill}
        onSelectProject={(slug) => navigate(`/projects/${slug}`)}
      />
    </div>
  );
}