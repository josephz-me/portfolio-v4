import GridContainer from '../components/GridContainer';
import ProjectHero from '../components/projects/ProjectHero';
import ProjectBody from '../components/projects/ProjectBody';
import ProjectMedia from '../components/projects/ProjectMedia';
import ProjectTitle from '../components/projects/ProjectTitle';
import Spacer from '../components/projects/Spacer';
import LE_1 from '../public/work/experiments/LE-1.jpg';
import LE_2 from '../public/work/experiments/LE-2.jpg';
import LE_3 from '../public/work/experiments/LE-3.jpg';
import Divider from '../components/projects/Divider';

export default function Brain() {
  return (
    <main className="min-h-[70vh]">
      <GridContainer>
        <ProjectHero content="/work/experiments/LE-3.jpg" />
        <ProjectTitle role="Anything & Everything">Experiments</ProjectTitle>
        <ProjectBody col={2}>
          {`A collection of experimental projects I pursued for joy and curiosity.
          Projects range from large collaborative projects done at Carnegie Mellon to
          mini prototypes built over a weekend. If any of these ideas resonate
          with you, would love to talk.`}
        </ProjectBody>
        <Divider />
        <ProjectBody title="Sensor Interfaces">
          Small experiments exploring alternative input modalities. Each project was completed with
          an Arduino Uno and a few thoughtfully selected sensors.
        </ProjectBody>
        <ProjectMedia hasControl src="/work/experiments/sensor-matrix-c.mp4" isVideo>
          A reverse space invasion game using an accelerometer and 8x8 LED board.
        </ProjectMedia>
        <ProjectMedia hasControl src="/work/experiments/sensor-chess.mp4" isVideo>
          Touchless chess clock leveraging 2 Time-of-Flight distance sensors. Players set and
          confirm time settings based on hand duration and proximity.
        </ProjectMedia>
        <Divider />
        <ProjectBody title="Lighting Engine">
          {`This was a form exploration from my time at Carnegie Mellon's School
          of Design. My prompt was to design a lamp, or lighting engine, that
          eased a person's ability to sleep. This form was inspired by the organic forms of
          shells and the hues of a himalayan salt lamp.`}
        </ProjectBody>
        <ProjectMedia src={LE_1}></ProjectMedia>
        <ProjectMedia src={LE_2}></ProjectMedia>
        <ProjectMedia src={LE_3}></ProjectMedia>
        <Divider />
        <Spacer />
      </GridContainer>
    </main>
  );
}
