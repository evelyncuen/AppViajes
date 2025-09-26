
import React, { useState, useEffect } from 'react';
import { Page, DepartureLog, ChecklistItems } from '../../types';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Header from '../ui/Header';
import ImagePicker from '../ImagePicker';
import ChecklistItem from '../ChecklistItem';
import SignaturePad from '../SignaturePad';

interface DepartureLogScreenProps {
  navigate: (page: Page) => void;
  addLog: (log: Omit<DepartureLog, 'id'>) => void;
}

const DepartureLogScreen: React.FC<DepartureLogScreenProps> = ({ navigate, addLog }) => {
  const [dateTime, setDateTime] = useState({ date: '', time: '' });
  const [badgePhoto, setBadgePhoto] = useState<string | null>(null);
  const [unitPhoto, setUnitPhoto] = useState<string | null>(null);
  const [truckId, setTruckId] = useState('');
  const [trailerId, setTrailerId] = useState('');
  const [dispatcherName, setDispatcherName] = useState('');
  const [dispatcherSignature, setDispatcherSignature] = useState<string | null>(null);
  const [verifierSignature, setVerifierSignature] = useState<string | null>(null);
  const [operatorSignature, setOperatorSignature] = useState<string | null>(null);

  const [checklist, setChecklist] = useState<ChecklistItems>({
    cabinCleanliness: null,
    mainLight: null,
    windshield: null,
    oilLevels: null,
  });
  
  useEffect(() => {
    const now = new Date();
    setDateTime({
      date: now.toLocaleDateString('es-ES', { year: 'numeric', month: '2-digit', day: '2-digit' }),
      time: now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    });
  }, []);

  const handleChecklistChange = (item: keyof ChecklistItems, value: boolean) => {
    setChecklist(prev => ({ ...prev, [item]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if(Object.values(checklist).some(v => v === null)) {
      alert("Por favor, complete todos los puntos del checklist.");
      return;
    }

    if (!dispatcherSignature || !verifierSignature || !operatorSignature) {
      alert("Se requieren todas las firmas para guardar el registro.");
      return;
    }
    
    addLog({
      date: dateTime.date,
      time: dateTime.time,
      badgePhoto,
      unitPhoto,
      truckId,
      trailerId,
      checklist: checklist as Required<ChecklistItems>,
      dispatcherName,
      dispatcherSignature,
      verifierSignature,
      operatorSignature,
    });
  };

  return (
    <div>
      <Header title="Registro de Salida" navigate={navigate} />
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 bg-slate-100 rounded-lg">
              <p className="text-sm text-slate-700">Fecha</p>
              <p className="font-bold text-lg text-slate-900">{dateTime.date}</p>
            </div>
            <div className="text-center p-3 bg-slate-100 rounded-lg">
              <p className="text-sm text-slate-700">Hora</p>
              <p className="font-bold text-lg text-slate-900">{dateTime.time}</p>
            </div>
          </div>
          <div className="space-y-4">
             <ImagePicker label="Foto de Gafete" onImagesChange={(urls) => setBadgePhoto(urls[0] || null)} />
             <ImagePicker label="Foto de Unidad" onImagesChange={(urls) => setUnitPhoto(urls[0] || null)} />
          </div>
        </Card>

        <Card>
          <div className="space-y-4">
            <Input label="Económico Camión" id="truckId" value={truckId} onChange={(e) => setTruckId(e.target.value)} required />
            <Input label="Económico Caja" id="trailerId" value={trailerId} onChange={(e) => setTrailerId(e.target.value)} required />
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-bold mb-2">Checklist de Salida</h2>
          <ChecklistItem label="Limpieza de Cabina" value={checklist.cabinCleanliness} onValueChange={(v) => handleChecklistChange('cabinCleanliness', v)} />
          <ChecklistItem label="Luz Principal" value={checklist.mainLight} onValueChange={(v) => handleChecklistChange('mainLight', v)} />
          <ChecklistItem label="Parabrisas" value={checklist.windshield} onValueChange={(v) => handleChecklistChange('windshield', v)} />
          {/* FIX: Corrected typo in prop name from onValuechange to onValueChange. */}
          <ChecklistItem label="Niveles de Aceite" value={checklist.oilLevels} onValueChange={(v) => handleChecklistChange('oilLevels', v)} />
        </Card>

        <Card>
          <div className="space-y-6">
            <Input label="Nombre Tráfico" id="dispatcherName" value={dispatcherName} onChange={(e) => setDispatcherName(e.target.value)} required />
            <SignaturePad label="Firma Tráfico" onSignatureChange={setDispatcherSignature} />
            <SignaturePad label="Firma Salida Verificador" onSignatureChange={setVerifierSignature} />
            <SignaturePad label="Firma Salida Operador" onSignatureChange={setOperatorSignature} />
          </div>
        </Card>

        <Button type="submit" variant="primary">Guardar Registro</Button>
      </form>
    </div>
  );
};

export default DepartureLogScreen;