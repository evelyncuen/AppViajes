import React from 'react';
import { Page } from '../../types';

interface HeaderProps {
  title: string;
  navigate: (page: Page) => void;
  backPage?: Page;
}

const BackArrowIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const Header: React.FC<HeaderProps> = ({ title, navigate, backPage = Page.HOME }) => {
  return (
    <header className="flex items-center mb-6">
      <button 
        onClick={() => navigate(backPage)}
        className="p-2 rounded-full text-white hover:bg-white/20 transition-colors mr-2"
        aria-label="Volver"
      >
        <BackArrowIcon />
      </button>
      <h1 className="text-2xl font-bold text-white drop-shadow-sm">{title}</h1>
    </header>
  );
};

export default Header;