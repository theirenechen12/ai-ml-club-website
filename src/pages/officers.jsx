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

const Banner = styled.div`
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.08);
  margin-bottom: 32px;
  img { width: 100%; display: block; }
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

const Muted = styled.p`
  color: #9aa3bf;
  font-size: 14px;
  margin-bottom: 16px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 18px;
  margin-top: 16px;
`;

const Card = styled.article`
  background: #11162a;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  padding: 24px;
  transition: transform 0.2s, border-color 0.2s;
  &:hover {
    transform: translateY(-4px);
    border-color: rgba(79,140,255,0.4);
  }
`;

const Avatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #4f8cff 0%, #7b2ff7 50%, #00d4ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  color: #fff;
  margin-bottom: 14px;
`;

const Name = styled.h3`
  font-size: 17px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 4px;
`;

const Role = styled.p`
  color: #00d4ff;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 10px;
`;

const Bio = styled.p`
  color: #9aa3bf;
  font-size: 14px;
  line-height: 1.5;
`;

const officers = [
  { initials: "MR", name: "Mark Raspopov", role: "Founder & President", bio: "Leads club strategy, general meetings, and external partnerships. Coordinates with the club advisor on academic-year planning." },
  { initials: "MF", name: "Matthew Floresca Tom", role: "Vice President", bio: "Supports the president in day-to-day operations, delegates tasks across the executive team, and helps organize hackathons and events." },
  { initials: "AT", name: "Alston T.", role: "Project Manager", bio: "Plans and runs workshops and projects, helping students of all backgrounds learn AI and ML both in theory and in practice." },
  { initials: "BA", name: "Brian Andrade", role: "Fundraising Chair", bio: "Secures sponsorships and funding to support club events, competitions, and resources." },
  { initials: "BH", name: "Bohdan Hrotovytskyy", role: "Executive Member", bio: "Supports tabling, membership drives, and event logistics throughout the academic year." },
  { initials: "CG", name: "Clara Garza", role: "Executive Member", bio: "Supports club operations and community outreach at campus and STEM events." },
  { initials: "AL", name: "Aaran Li", role: "Executive Member", bio: "Contributes to event planning, tabling, and member engagement." },
  { initials: "IC", name: "Irene Chen", role: "Executive Member", bio: "Supports club operations, communications, and community engagement." },
];

const Officers = () => {
  return (
    <Container>
      <PageHead>
        <PageTitle>Our Officers</PageTitle>
        <PageLead>The executive team that leads the club's events, workshops, and community.</PageLead>
      </PageHead>

      <Banner>
        <img src="/officers.jpg" alt="AI & ML Club officers team photo" />
      </Banner>

      <Block>
        <BlockTitle>Executive Team</BlockTitle>
        <Muted>Roles and responsibilities are subject to change each academic year. Reach out to any officer to get involved.</Muted>
        <Grid>
          {officers.map((o) => (
            <Card key={o.name}>
              <Avatar>{o.initials}</Avatar>
              <Name>{o.name}</Name>
              <Role>{o.role}</Role>
              <Bio>{o.bio}</Bio>
            </Card>
          ))}
        </Grid>
      </Block>

      <Block>
        <BlockTitle>Club Advisor</BlockTitle>
        <Muted>The club is advised by faculty who help manage and guide its activities.</Muted>
        <p><strong>Dr. Mohammad Pourhomayoun</strong> &mdash; Club Advisor</p>
      </Block>
    </Container>
  );
};

export default Officers;