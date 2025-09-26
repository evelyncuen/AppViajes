import React from 'react';
import { Page, RepairLog } from '../../types';
import Header from '../ui/Header';
import Card from '../ui/Card';

interface RepairLogDetailScreenProps {
  log: RepairLog;
  navigate: (page: Page) => void;
}

const DetailRow: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="flex justify-between items-start py-3 border-b border-slate-200 last:border-b-0">
        <span className="text-slate-600 font-medium whitespace-nowrap mr-4">{label}</span>
        <span className="text-slate-800 font-semibold text-right">{value}</span>
    </div>
);

const RepairLogDetailScreen: React.FC<RepairLogDetailScreenProps> = ({ log, navigate }) => {
  return (
    <div>
      <Header title={`Detalle Reparación: ${log.truckId}`} navigate={navigate} backPage={Page.VIEW_LOGS} />
      <div className="space-y-6">
        <Card>
          <h2 className="text-lg font-bold mb-2">Información de Reparación</h2>
          <DetailRow label="Fecha de Inicio" value={log.startDate} />
          <DetailRow label="Hora de Inicio" value={log.startTime} />
          <DetailRow label="Nombre del Mecánico" value={log.mechanicName} />
          <DetailRow label="Económico Camión" value={log.truckId} />
          <DetailRow label="Económico Caja" value={log.trailerId || 'N/A'} />
          <DetailRow label="Ubicación" value={log.repairLocation} />
          <DetailRow label="Kilometraje" value={log.kilometers.toLocaleString()} />
        </Card>

        <Card>
          <h2 className="text-lg font-bold mb-2">Descripción del Daño</h2>
          <p className="text-slate-700 bg-slate-50 p-3 rounded-md whitespace-pre-wrap">{log.damageDescription || 'No se proporcionó descripción.'}</p>
        </Card>

        <Card>
            <h2 className="text-lg font-bold mb-4">Fotos del Daño</h2>
            {log.photos.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {log.photos.map((photo, index) => (
                        <div key={index}>
                            <img src={photo} alt={`Daño ${index + 1}`} className="w-full h-32 object-cover rounded-lg shadow-md bg-slate-100" />
                        </div>
                    ))}
                </div>
            ) : (
                 <div className="flex items-center justify-center h-32 bg-slate-100 rounded-lg">
                    <p className="text-slate-500">No se adjuntaron fotos.</p>
                </div>
            )}
        </Card>
      </div>
    </div>
  );
};

export default RepairLogDetailScreen;
