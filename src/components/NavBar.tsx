import React from 'react';
import { NavLink } from 'react-router-dom';

const NavItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `
        relative px-6 py-2 no-underline
        text-white/70 bg-[#061428]/60 border border-[#00f2ff]/30
        font-['Orbitron'] text-sm tracking-widest
        transition-all duration-300 overflow-hidden group
        hover:text-[#00f2ff] hover:bg-[#00f2ff]/15 hover:border-[#00f2ff] hover:shadow-[0_0_15px_rgba(0,242,255,0.3)]
        ${isActive ? 'text-[#020b20] bg-[#00f2ff] border-[#00f2ff] shadow-[0_0_20px_rgba(0,242,255,0.6)] font-bold' : ''}
      `}
      style={{
        clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)'
      }}
    >
      {/* Scan effect */}
      <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-500 group-hover:left-full" />
      {children}
    </NavLink>
  );
};

const NavBar: React.FC = () => {
  return (
    <>
      <nav className="absolute top-[30px] left-[40px] z-50 flex gap-[15px] pointer-events-auto">
        <NavItem to="/digital-twin">数字孪生</NavItem>
        <NavItem to="/charts">数据图表</NavItem>
      </nav>

      <nav className="absolute top-[30px] right-[40px] z-50 flex gap-[15px] pointer-events-auto">
        <NavItem to="/admin">后台管理</NavItem>
      </nav>
    </>
  );
};

export default NavBar;
