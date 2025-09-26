export enum Page {
  HOME,
  DEPARTURE_LOG,
  REPAIR_LOG,
  VIEW_LOGS,
  DEPARTURE_LOG_DETAIL,
  REPAIR_LOG_DETAIL,
}

export interface ChecklistItems {
  cabinCleanliness: boolean | null;
  mainLight: boolean | null;
  windshield: boolean | null;
  oilLevels: boolean | null;
}

export interface DepartureLog {
  id: string;
  date: string;
  time: string;
  badgePhoto: string | null;
  unitPhoto: string | null;
  truckId: string;
  trailerId: string;
  checklist: ChecklistItems;
  dispatcherName: string;
  dispatcherSignature: string | null;
  verifierSignature: string | null;
  operatorSignature: string | null;
}

export interface RepairLog {
  id: string;
  startDate: string;
  startTime: string;
  mechanicName: string;
  truckId: string;
  trailerId: string;
  repairLocation: string;
  kilometers: number;
  damageDescription: string;
  photos: string[];
}