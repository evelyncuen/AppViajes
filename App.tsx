import React, { useState, useCallback } from 'react';
import { Page, DepartureLog, RepairLog } from './types';
import HomeScreen from './components/screens/HomeScreen';
import DepartureLogScreen from './components/screens/DepartureLogScreen';
import RepairLogScreen from './components/screens/RepairLogScreen';
import ViewLogsScreen from './components/screens/ViewLogsScreen';
import DepartureLogDetailScreen from './components/screens/DepartureLogDetailScreen';
import RepairLogDetailScreen from './components/screens/RepairLogDetailScreen';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [departureLogs, setDepartureLogs] = useState<DepartureLog[]>([]);
  const [repairLogs, setRepairLogs] = useState<RepairLog[]>([]);
  const [selectedDepartureLog, setSelectedDepartureLog] = useState<DepartureLog | null>(null);
  const [selectedRepairLog, setSelectedRepairLog] = useState<RepairLog | null>(null);

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const addDepartureLog = (log: Omit<DepartureLog, 'id'>) => {
    const newLog = { ...log, id: new Date().toISOString() };
    setDepartureLogs(prevLogs => [newLog, ...prevLogs]);
    alert('Registro de Salida Guardado Exitosamente');
    navigate(Page.HOME);
  };

  const addRepairLog = (log: Omit<RepairLog, 'id'>) => {
    const newLog = { ...log, id: new Date().toISOString() };
    setRepairLogs(prevLogs => [newLog, ...prevLogs]);
    alert('Registro de Reparación Guardado Exitosamente');
    navigate(Page.HOME);
  };

  const viewDepartureLogDetail = (log: DepartureLog) => {
    setSelectedDepartureLog(log);
    navigate(Page.DEPARTURE_LOG_DETAIL);
  };

  const viewRepairLogDetail = (log: RepairLog) => {
    setSelectedRepairLog(log);
    navigate(Page.REPAIR_LOG_DETAIL);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.DEPARTURE_LOG:
        return <DepartureLogScreen navigate={navigate} addLog={addDepartureLog} />;
      case Page.REPAIR_LOG:
        return <RepairLogScreen navigate={navigate} addLog={addRepairLog} />;
      case Page.VIEW_LOGS:
        return (
          <ViewLogsScreen 
            navigate={navigate} 
            departureLogs={departureLogs} 
            repairLogs={repairLogs}
            onSelectDeparture={viewDepartureLogDetail}
            onSelectRepair={viewRepairLogDetail}
          />
        );
      case Page.DEPARTURE_LOG_DETAIL:
        if (!selectedDepartureLog) {
            navigate(Page.HOME);
            return null;
        }
        return <DepartureLogDetailScreen navigate={navigate} log={selectedDepartureLog} />;
      case Page.REPAIR_LOG_DETAIL:
        if (!selectedRepairLog) {
            navigate(Page.HOME);
            return null;
        }
        return <RepairLogDetailScreen navigate={navigate} log={selectedRepairLog} />;
      case Page.HOME:
      default:
        return <HomeScreen navigate={navigate} />;
    }
  };
  
  const appBackground = 'bg-gradient-to-br from-blue-600 to-indigo-900';

  return (
    <div className={`min-h-screen font-sans ${appBackground} transition-colors duration-500`}>
      <main className="max-w-2xl mx-auto p-4 sm:p-6">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;