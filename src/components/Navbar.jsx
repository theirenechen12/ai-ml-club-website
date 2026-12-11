import { Nav, NavInner, Brand, BrandMark, BrandText, NavMenu, NavLink } from "./NavbarElements.js";

export default function Navbar() {
  return (
    <Nav>
      <NavInner>
        <Brand to="/">
          <BrandMark>AI/ML</BrandMark>
          <BrandText>Artificial Intelligence &amp; Machine Learning Club</BrandText>
        </Brand>
        <NavMenu>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/officers">Officers</NavLink>
        </NavMenu>
      </NavInner>
    </Nav>
  );
}