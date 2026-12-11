import { Link } from "react-router-dom";
import styled from "styled-components";

const Hero = styled.section`
  padding: 120px 0 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    top: -120px;
    left: 50%;
    transform: translateX(-50%);
    width: 720px;
    height: 720px;
    background: radial-gradient(circle, rgba(79,140,255,0.25) 0%, rgba(123,47,247,0.12) 40%, transparent 70%);
    filter: blur(40px);
    pointer-events: none;
    z-index: 0;
  }
  & > * { position: relative; z-index: 1; }
`;

const Title = styled.h1`
  font-size: clamp(36px, 6vw, 64px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -1.5px;
  background: linear-gradient(180deg, #ffffff 0%, #a8b3d1 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 12px;
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: #00d4ff;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 24px;
`;

const Lede = styled.p`
  max-width: 640px;
  margin: 0 auto 36px;
  color: #9aa3bf;
  font-size: 18px;
`;

const HeroActions = styled.div`
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 40px 0 80px;
  @media (max-width: 720px) { grid-template-columns: 1fr; }
`;

const Stat = styled.div`
  background: #151a2e;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  padding: 24px;
  text-align: center;
`;

const StatNum = styled.div`
  font-size: 36px;
  font-weight: 800;
  background: linear-gradient(135deg, #4f8cff 0%, #7b2ff7 50%, #00d4ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const StatLabel = styled.div`
  color: #9aa3bf;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

const Home = () => {
  return (
    <>
      <Hero>
        <Container>
          <Subtitle>Cal State LA</Subtitle>
          <Title>Artificial Intelligence &amp; Machine Learning Club</Title>
          <Lede>
            A student organization dedicated to exploring, building, and sharing knowledge in
            artificial intelligence and machine learning. We bring students with a common passion
            into the field of computing.
          </Lede>
          <HeroActions>
            <a className="btn btn-primary" href="https://calstatela.presence.io/organization/artificial-intelligence-and-machine-learning-club" target="_blank" rel="noopener">Join Us on Presence</a>
            <Link className="btn btn-ghost" to="/officers">Meet the Officers</Link>
          </HeroActions>
        </Container>
      </Hero>

      <Container>
        <Stats>
          <Stat>
            <StatNum>164+</StatNum>
            <StatLabel>Members</StatLabel>
          </Stat>
          <Stat>
            <StatNum>9+</StatNum>
            <StatLabel>Workshops</StatLabel>
          </Stat>
          <Stat>
            <StatNum>2024</StatNum>
            <StatLabel>Founded</StatLabel>
          </Stat>
        </Stats>
      </Container>
    </>
  );
};

export default Home;