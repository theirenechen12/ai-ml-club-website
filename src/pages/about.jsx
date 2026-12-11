import styled from "styled-components";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

const PageHead = styled.section`
  padding: 80px 0 40px;
  text-align: center;
`;

const PageTitle = styled.h1`
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 800;
  letter-spacing: -1px;
  margin-bottom: 12px;
  background: linear-gradient(180deg, #ffffff 0%, #a8b3d1 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const PageLead = styled.p`
  color: #9aa3bf;
  font-size: 18px;
`;

const Block = styled.section`
  background: #151a2e;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  padding: 32px;
  margin-bottom: 24px;
`;

const BlockTitle = styled.h2`
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 12px;
  color: #fff;
`;

const BlockText = styled.p`
  color: #9aa3bf;
  margin-bottom: 12px;
  &:last-child { margin-bottom: 0; }
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  li {
    position: relative;
    padding-left: 28px;
    margin-bottom: 10px;
    color: #9aa3bf;
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 8px;
      width: 14px;
      height: 14px;
      border-radius: 4px;
      background: linear-gradient(135deg, #4f8cff 0%, #7b2ff7 50%, #00d4ff 100%);
      box-shadow: 0 0 12px rgba(79,140,255,0.4);
    }
  }
`;

const Btn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  background: linear-gradient(135deg, #4f8cff 0%, #7b2ff7 50%, #00d4ff 100%);
  color: #fff;
  box-shadow: 0 8px 24px rgba(79,140,255,0.3);
  &:hover { transform: translateY(-2px); color: #fff; }
`;

const About = () => {
  return (
    <Container>
      <PageHead>
        <PageTitle>About the Club</PageTitle>
        <PageLead>Learn who we are, what we do, and how to get involved.</PageLead>
      </PageHead>

      <Block>
        <BlockTitle>Our Mission</BlockTitle>
        <BlockText>
          The Artificial Intelligence and Machine Learning Club at California State University, Los Angeles
          is a student organization dedicated to encouraging, providing, and supporting students and
          individuals interested in artificial intelligence and machine learning. We enrich education
          by building a community where students of all backgrounds can grow their AI/ML skills.
        </BlockText>
        <BlockText>
          Through lectures, seminars, workshops, resources, AI/ML projects, and internal competitions,
          we help members deepen both theoretical understanding and practical ability. We also
          participate in external hackathons, events, conferences, challenges, field trips, and
          guest speaker events to stay connected to the wider AI/ML community.
        </BlockText>
      </Block>

      <Block>
        <BlockTitle>What We Do</BlockTitle>
        <FeatureList>
          <li>Hands-on workshops and project-based learning sessions.</li>
          <li>Seminars and guest speaker events with researchers and industry practitioners.</li>
          <li>Internal competitions and AI/ML projects for students of all skill levels.</li>
          <li>Collaboration on hackathons and campus-wide STEM events.</li>
        </FeatureList>
      </Block>

      <Block>
        <BlockTitle>Get Involved</BlockTitle>
        <BlockText>
          We welcome students from every major and year. To join the club, visit our official
          Presence page, attend a general meeting, or reach out to any of our officers.
        </BlockText>
        <Btn href="https://calstatela.presence.io/organization/artificial-intelligence-and-machine-learning-club" target="_blank" rel="noopener">
          Join Us on Presence
        </Btn>
      </Block>
    </Container>
  );
};

export default About;