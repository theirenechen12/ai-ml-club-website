import { NavLink as Link } from "react-router-dom";
import styled from "styled-components";

export const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(12px);
  background: rgba(10,14,26,0.7);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  padding: 0 24px;
`;

export const NavInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  gap: 24px;
`;

export const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  &:hover { color: #fff; }
`;

export const BrandMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f8cff 0%, #7b2ff7 50%, #00d4ff 100%);
  color: #fff;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.5px;
`;

export const BrandText = styled.span`
  font-size: 15px;
  @media (max-width: 720px) { display: none; }
`;

export const NavMenu = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const NavLink = styled(Link)`
  color: #9aa3bf;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s, background 0.2s;

  &:hover { color: #fff; background: rgba(255,255,255,0.05); }
  &.active { color: #fff; background: rgba(79,140,255,0.15); }
`;