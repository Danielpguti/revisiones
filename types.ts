
export enum ServiceType {
    REVISION = 'Revisión del vehículo',
    NEUMATICOS = 'Cambio de neumáticos a domicilio',
}

export enum TimeSlot {
    MANANA = 'Mañana (9:00 - 14:00)',
    TARDE = 'Tarde (15:00 - 19:00)',
}

export enum ServiceLocation {
    RECOGIDA = 'Recogida y entrega',
    DOMICILIO = 'Servicio en domicilio/trabajo',
}

export enum TireQuality {
    ALTA_GAMA = 'Alta gama',
    OPTIMO = 'Óptimo',
    ECONOMICO = 'Económico',
}

export interface BookingData {
    serviceType: ServiceType | '';
    name: string;
    email: string;
    phone: string;
    address: string;
    date: string;
    timeSlot: TimeSlot | '';
    serviceLocation: ServiceLocation | '';
    licensePlate?: string;
    carBrand: string;
    carModel: string;
    carYear: string;
    observations?: string;
    tireSize?: string;
    tireQuality?: TireQuality | '';
    tireCondition?: string;
    agreedToVerification: boolean;
    agreedToPrivacy: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
