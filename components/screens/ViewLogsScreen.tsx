import React, { useState } from 'react';
import { Page, DepartureLog, RepairLog } from '../../types';
import Header from '../ui/Header';
import Card from '../ui/Card';

interface ViewLogsScreenProps {
  navigate: (page: Page) => void;
  departureLogs: DepartureLog[];
  repairLogs: RepairLog[];
  onSelectDeparture: (log: DepartureLog) => void;
  onSelectRepair: (log: RepairLog) => void;
}

type ActiveTab = 'departures' | 'repairs';

const ViewLogsScreen: React.FC<ViewLogsScreenProps> = ({ navigate, departureLogs, repairLogs, onSelectDeparture, onSelectRepair }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('departures');

  const renderDepartureLogs = () => {
    if (departureLogs.length === 0) {
      return <p className="text-center text-indigo-200 mt-8">No hay registros de salida guardados.</p>;
    }
    return (
      <div className="space-y-4">
        {departureLogs.map(log => (
          <div key={log.id} onClick={() => onSelectDeparture(log)} className="cursor-pointer transition-transform transform hover:scale-[1.02]">
            <Card className="bg-white/90 backdrop-blur-sm">
              <div className="flex justify-between items-center">
                  <h3 className="font-bold text-lg text-slate-800">Camión: {log.truckId}</h3>
                  <span className="text-sm text-slate-500">{log.date} - {log.time}</span>
              </div>
              <p className="text-slate-600 mt-2">Tráfico: <span className="font-medium">{log.dispatcherName}</span></p>
            </Card>
          </div>
        ))}
      </div>
    );
  };

  const renderRepairLogs = () => {
    if (repairLogs.length === 0) {
      return <p className="text-center text-indigo-200 mt-8">No hay registros de reparación guardados.</p>;
    }
    return (
      <div className="space-y-4">
        {repairLogs.map(log => (
          <div key={log.id} onClick={() => onSelectRepair(log)} className="cursor-pointer transition-transform transform hover:scale-[1.02]">
            <Card className="bg-white/90 backdrop-blur-sm">
              <div className="flex justify-between items-center">
                  <h3 className="font-bold text-lg text-slate-800">Camión: {log.truckId}</h3>
                  <span className="text-sm text-slate-500">{log.startDate} - {log.startTime}</span>
              </div>
              <p className="text-slate-600 mt-2">Mecánico: <span className="font-medium">{log.mechanicName}</span></p>
            </Card>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <Header title="Historial de Registros" navigate={navigate} />
      
      <div className="mb-6">
        <div className="flex border-b border-white/20">
          <button
            onClick={() => setActiveTab('departures')}
            className={`flex-1 py-2 text-center font-semibold transition-colors ${
              activeTab === 'departures'
                ? 'text-white border-b-2 border-white'
                : 'text-indigo-200 hover:text-white'
            }`}
          >
            Salidas ({departureLogs.length})
          </button>
          <button
            onClick={() => setActiveTab('repairs')}
            className={`flex-1 py-2 text-center font-semibold transition-colors ${
              activeTab === 'repairs'
                ? 'text-white border-b-2 border-white'
                : 'text-indigo-200 hover:text-white'
            }`}
          >
            Reparaciones ({repairLogs.length})
          </button>
        </div>
      </div>

      <div>
        {activeTab === 'departures' ? renderDepartureLogs() : renderRepairLogs()}
      </div>
    </div>
  );
};

export default ViewLogsScreen;