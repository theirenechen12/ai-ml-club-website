import React from "react";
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
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4f8cff 0%, #7b2ff7 50%, #00d4ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 22px;
  color: #fff;
  margin-bottom: 14px;
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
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

const AdvisorCard = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  img {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid rgba(79,140,255,0.4);
  }
  .info h3 { color: #fff; font-size: 18px; margin-bottom: 4px; }
  .info p { color: #9aa3bf; font-size: 14px; }
`;

const officers = [
  { initials: "MR", name: "Mark Raspopov", role: "President", image: "/officers/mark-raspopov.jpg", bio: "Leads club strategy, general meetings, and external partnerships." },
  { initials: "AT", name: "Alston Tang", role: "Vice President", image: "/officers/alston-tang.jpg", bio: "Supports the president in day-to-day operations and helps organize events." },
  { initials: "JM", name: "Jia Mistry", role: "Secretary", image: "/officers/jia-mistry.jpg", bio: "Manages club records, meeting minutes, and internal communications." },
  { initials: "MF", name: "Matthew Floresca Tom", role: "Vice President", image: "/officers/matthew-floresca-tom.jpg", bio: "Supports operations, delegates tasks across the executive team, and helps organize hackathons." },
  { initials: "AW", name: "Alynne Wong", role: "Treasurer", image: "/officers/alynne-wong.jpg", bio: "Manages club finances, budgeting, and funding requests." },
  { initials: "BH", name: "Bohdan Hrotovytskyy", role: "VP of Internal Affairs", image: "/officers/bohdan-hrotovytskyy.jpg", bio: "Oversees internal operations and member engagement." },
  { initials: "MN", name: "Mar Nawaz", role: "Design Chair", image: "/officers/mar-nawaz.jpg", bio: "Leads visual design and branding for club materials and events." },
  { initials: "IC", name: "Irene Chen", role: "PR Chair", image: "/officers/irene-chen.jpg", bio: "Handles public relations, communications, and community outreach." },
  { initials: "JJ", name: "Joe Jimenez", role: "VP of External Affairs", image: "/officers/joe-jimenez.jpg", bio: "Manages external partnerships and outreach to other organizations." },
  { initials: "BT", name: "Brian Ta", role: "Fundraising Chair", image: "/officers/brian-ta.jpg", bio: "Secures sponsorships and funding to support club events and resources." },
];

const Officers = () => {
  return (
    <Container>
      <PageHead>
        <PageTitle>Our Officers</PageTitle>
        <PageLead>The executive team that leads the club's events, workshops, and community.</PageLead>
      </PageHead>

      <Block>
        <BlockTitle>Executive Team</BlockTitle>
        <Muted>Roles and responsibilities are subject to change each academic year. Reach out to any officer to get involved.</Muted>
        <Grid>
          {officers.map((o) => (
            <Card key={o.name}>
              <Avatar>
                {o.image ? <img src={o.image} alt={o.name} /> : o.initials}
              </Avatar>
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
        <AdvisorCard>
          <img src="/officers/mohammad-pourhomayoun.jpg" alt="Mohammad Pourhomayoun" />
          <div className="info">
            <h3>Mohammad Pourhomayoun, Ph.D.</h3>
            <p>Advisor</p>
          </div>
        </AdvisorCard>
      </Block>
    </Container>
  );
};

export default Officers;