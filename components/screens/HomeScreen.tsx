import React from 'react';
import { Page } from '../../types';
import Button from '../ui/Button';

interface HomeScreenProps {
  navigate: (page: Page) => void;
}

const TruckIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8l2-2zM5 11h3" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 16h2v-3.07a1 1 0 00-.55-.89l-2-1.11a1 1 0 00-1.45.89V16z" />
  </svg>
);

const WrenchIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const HistoryIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const HomeScreen: React.FC<HomeScreenProps> = ({ navigate }) => {
  const glassButtonClasses = 'bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 focus:ring-white/50';
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-white tracking-tight sm:text-5xl drop-shadow-lg">
                Registro de Viajes SSPI
            </h1>
            <p className="mt-4 text-lg text-indigo-200 drop-shadow">
                Seleccione una opción para comenzar un nuevo registro.
            </p>
        </div>
        <div className="w-full max-w-sm space-y-4">
            <Button onClick={() => navigate(Page.DEPARTURE_LOG)} variant="primary" className={glassButtonClasses}>
                <TruckIcon />
                <span>Agregar Registro de Salida</span>
            </Button>
            <Button onClick={() => navigate(Page.REPAIR_LOG)} variant="secondary" className={glassButtonClasses}>
                <WrenchIcon />
                <span>Agregar Registro de Reparación</span>
            </Button>
            <Button onClick={() => navigate(Page.VIEW_LOGS)} variant="secondary" className={glassButtonClasses}>
                <HistoryIcon />
                <span>Ver Historial de Registros</span>
            </Button>
        </div>
    </div>
  );
};

export default HomeScreen;
