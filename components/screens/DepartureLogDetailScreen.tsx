import React from 'react';
import { Page, DepartureLog } from '../../types';
import Header from '../ui/Header';
import Card from '../ui/Card';

interface DepartureLogDetailScreenProps {
  log: DepartureLog;
  navigate: (page: Page) => void;
}

const DetailRow: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="flex justify-between items-center py-3 border-b border-slate-200 last:border-b-0">
        <span className="text-slate-600 font-medium">{label}</span>
        <span className="text-slate-800 font-semibold text-right">{value}</span>
    </div>
);

const CheckIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>;
const XIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;

const PhotoDisplay: React.FC<{ label: string; src: string | null }> = ({ label, src }) => (
    <div>
        <h3 className="text-md font-semibold text-slate-700 mb-2">{label}</h3>
        {src ? (
            <img src={src} alt={label} className="rounded-lg shadow-md w-full h-auto object-cover bg-slate-100" />
        ) : (
            <div className="flex items-center justify-center h-32 bg-slate-100 rounded-lg">
                <p className="text-slate-500">No hay foto</p>
            </div>
        )}
    </div>
);

const DepartureLogDetailScreen: React.FC<DepartureLogDetailScreenProps> = ({ log, navigate }) => {
  return (
    <div>
      <Header title={`Detalle Salida: ${log.truckId}`} navigate={navigate} backPage={Page.VIEW_LOGS} />
      <div className="space-y-6">
        <Card>
          <h2 className="text-lg font-bold mb-2">Información General</h2>
          <DetailRow label="Fecha" value={log.date} />
          <DetailRow label="Hora" value={log.time} />
          <DetailRow label="Económico Camión" value={log.truckId} />
          <DetailRow label="Económico Caja" value={log.trailerId} />
          <DetailRow label="Nombre Tráfico" value={log.dispatcherName} />
        </Card>

        <Card>
          <h2 className="text-lg font-bold mb-4">Fotos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PhotoDisplay label="Foto de Gafete" src={log.badgePhoto} />
            <PhotoDisplay label="Foto de Unidad" src={log.unitPhoto} />
          </div>
        </Card>
        
        <Card>
          <h2 className="text-lg font-bold mb-2">Checklist</h2>
          <DetailRow label="Limpieza de Cabina" value={log.checklist.cabinCleanliness ? <CheckIcon /> : <XIcon />} />
          <DetailRow label="Luz Principal" value={log.checklist.mainLight ? <CheckIcon /> : <XIcon />} />
          <DetailRow label="Parabrisas" value={log.checklist.windshield ? <CheckIcon /> : <XIcon />} />
          <DetailRow label="Niveles de Aceite" value={log.checklist.oilLevels ? <CheckIcon /> : <XIcon />} />
        </Card>

        <Card>
            <h2 className="text-lg font-bold mb-4">Firmas</h2>
            <div className="space-y-4">
                <PhotoDisplay label="Firma Tráfico" src={log.dispatcherSignature} />
                <PhotoDisplay label="Firma Salida Verificador" src={log.verifierSignature} />
                <PhotoDisplay label="Firma Salida Operador" src={log.operatorSignature} />
            </div>
        </Card>
      </div>
    </div>
  );
};

export default DepartureLogDetailScreen;
