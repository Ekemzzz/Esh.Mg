import SectionHeading from '../ui/SectionHeading';
import ProjectCard from './ProjectCard';
import { projects, workSection, workStatus } from '../../data/projects';

/** Seven case studies; three columns from 1280px up. */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="section-pad bg-bg2">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          headingId="work-heading"
          lead={workSection.titleLead}
          accent={workSection.titleAccent}
          tail={workSection.titleTail}
          sub={workSection.sub}
        />

        <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-[clamp(1rem,2.2vw,1.6rem)] min-[1280px]:grid-cols-[repeat(3,minmax(0,1fr))] min-[1280px]:gap-[1.8rem] max-[767px]:mt-8 max-[767px]:gap-7">
          {projects.map((project) => (
            <ProjectCard key={project.name} status={workStatus} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
