import GridContainer from '../components/GridContainer';
import ProjectHero from '../components/projects/ProjectHero';
import ProjectBody from '../components/projects/ProjectBody';
import ProjectTitle from '../components/projects/ProjectTitle';
import ProjectDetails from '../components/projects/ProjectDetails';
import LinkCard from '../components/projects/LinkCard';

export default function Cognition() {
  return (
    <main className="min-h-[70vh]">
      <GridContainer>
        <ProjectHero content="/project-covers/cognition.jpg" />
        <ProjectTitle role="Applied AI Research">Cognition</ProjectTitle>
        <ProjectBody col={2}>
          I lead design at Cognition, where we build AI tools for writing software, including Devin.
          I focus on how engineers work alongside autonomous agents: how they hand off work, follow
          its progress, and decide when to step in.
        </ProjectBody>
        <ProjectDetails
          role={['Head of Design']}
          collaborators={['Design Team', 'Engineering', 'Founders']}
          duration="Present"
        />
        <LinkCard col={1} link="https://devin.ai">
          Devin.ai
        </LinkCard>
        <LinkCard col={2} link="https://cognition.com">
          Cognition.com
        </LinkCard>
      </GridContainer>
    </main>
  );
}
