export interface ServiceItem {
  id: string;
  name: string;
  rate: number;
  hours: number;
  total: number;
}

export interface OverheadItem {
  id: string;
  label: string;
  amount: number;
}

export interface ClientInfo {
  name: string;
  address: string;
  email: string;
  phone: string;
}

export interface ProjectScope {
  content: string;
}

export interface CalculationState {
  services: ServiceItem[];
  overheads: OverheadItem[];
  client: ClientInfo;
  projectScope: ProjectScope;
  overheadMarkup: number;
  buffer: number;
  profit: number;
}

export interface CalculationResults {
  serviceTotal: number;
  totalHours: number;
  overheadRaw: number;
  overheadCharge: number;
  baseBeforeBuffer: number;
  bufferAmount: number;
  baseCost: number;
  profitAmount: number;
  grandTotal: number;
}

export type Theme = 'light' | 'dark';

export type ActiveTab = 'services' | 'overheads' | 'client' | 'project-scope';