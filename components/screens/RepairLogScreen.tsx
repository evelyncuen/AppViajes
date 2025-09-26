
import React, { useState, useEffect } from 'react';
import { Page, RepairLog } from '../../types';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Header from '../ui/Header';
import ImagePicker from '../ImagePicker';

interface RepairLogScreenProps {
  navigate: (page: Page) => void;
  addLog: (log: Omit<RepairLog, 'id'>) => void;
}

const RepairLogScreen: React.FC<RepairLogScreenProps> = ({ navigate, addLog }) => {
  const [dateTime, setDateTime] = useState({ date: '', time: '' });
  const [mechanicName, setMechanicName] = useState('');
  const [truckId, setTruckId] = useState('');
  const [trailerId, setTrailerId] = useState('');
  const [repairLocation, setRepairLocation] = useState('');
  const [kilometers, setKilometers] = useState('');
  const [damageDescription, setDamageDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  useEffect(() => {
    const now = new Date();
    setDateTime({
      date: now.toLocaleDateString('es-ES', { year: 'numeric', month: '2-digit', day: '2-digit' }),
      time: now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLog({
      startDate: dateTime.date,
      startTime: dateTime.time,
      mechanicName,
      truckId,
      trailerId,
      repairLocation,
      kilometers: Number(kilometers) || 0,
      damageDescription,
      photos,
    });
  };

  return (
    <div>
      <Header title="Registro de Reparación" navigate={navigate} />
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
            <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-3 bg-slate-100 rounded-lg">
                <p className="text-sm text-slate-700">Fecha de Inicio</p>
                <p className="font-bold text-lg text-slate-900">{dateTime.date}</p>
                </div>
                <div className="text-center p-3 bg-slate-100 rounded-lg">
                <p className="text-sm text-slate-700">Hora de Inicio</p>
                <p className="font-bold text-lg text-slate-900">{dateTime.time}</p>
                </div>
            </div>
            <div className="space-y-4">
                <Input label="Nombre del Mecánico" id="mechanicName" value={mechanicName} onChange={(e) => setMechanicName(e.target.value)} required />
                <Input label="Económico Camión" id="truckId" value={truckId} onChange={(e) => setTruckId(e.target.value)} required />
                <Input label="Económico Caja" id="trailerId" value={trailerId} onChange={(e) => setTrailerId(e.target.value)} />
                <Input label="Ubicación de Reparación" id="repairLocation" value={repairLocation} onChange={(e) => setRepairLocation(e.target.value)} required />
                <Input label="Kilómetros" id="kilometers" type="number" value={kilometers} onChange={(e) => setKilometers(e.target.value)} required />
            </div>
        </Card>
        
        <Card>
            <div className="space-y-4">
                <div>
                    <label htmlFor="damageDescription" className="block text-sm font-medium text-slate-600 mb-1">Descripción del Daño</label>
                    <textarea 
                        id="damageDescription" 
                        rows={4}
                        value={damageDescription}
                        onChange={(e) => setDamageDescription(e.target.value)}
                        className="block w-full px-4 py-2 text-slate-900 bg-slate-50 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                    />
                </div>
                 <ImagePicker label="Fotos del Daño" onImagesChange={setPhotos} multiple />
            </div>
        </Card>

        <Button type="submit" variant="primary">Guardar Registro</Button>
      </form>
    </div>
  );
};

export default RepairLogScreen;