import React from 'react';
import { CarIcon } from './icons/CarIcon';
import { TireIcon } from './icons/TireIcon';
import { ServiceType } from '../types';

interface ServicesProps {
    onBookNowClick: (service: ServiceType) => void;
}

const ServiceCard: React.FC<{
    icon: React.ReactNode;
    title: string;
    price: string;
    description: string;
    features: string[];
    notice: string;
    buttonText: string;
    serviceType: ServiceType;
    onBookNowClick: (service: ServiceType) => void;
}> = ({ icon, title, price, description, features, notice, buttonText, serviceType, onBookNowClick }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
        <div className="p-8">
            <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mr-4 text-cyan-500">
                    {icon}
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-slate-800">{title}</h3>
                    <p className="text-xl font-semibold text-cyan-600">{price}</p>
                </div>
            </div>
            <p className="text-slate-600 mb-6">{description}</p>
            <ul className="space-y-3 mb-6">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mr-3 mt-1"></i>
                        <span className="text-slate-700">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
        <div className="mt-auto p-8 bg-slate-50">
            <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-4 rounded-md mb-6">
                <p className="font-semibold">{notice}</p>
            </div>
            <button
                onClick={() => onBookNowClick(serviceType)}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg text-lg transition-colors"
            >
                {buttonText}
            </button>
        </div>
    </div>
);


export const Services: React.FC<ServicesProps> = ({ onBookNowClick }) => {
    return (
        <section id="services" className="py-16 md:py-24 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Nuestros Servicios</h2>
                    <p className="text-lg text-slate-600 mt-2">Soluciones profesionales, donde tú estés.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    <ServiceCard
                        icon={<CarIcon className="w-8 h-8"/>}
                        title="Revisión del vehículo"
                        price="250€ mano de obra + recambios"
                        description="Mantenimiento completo para que tu coche esté siempre a punto. Nos encargamos de todo."
                        features={[
                            "Cambio de aceite y filtros (aceite, aire, habitáculo).",
                            "Revisión de 30 puntos de control clave.",
                            "Informe básico del estado del vehículo.",
                            "Plus: Recogida y entrega en tu trabajo o domicilio."
                        ]}
                        notice="El precio final se confirmará tras la verificación de los materiales necesarios para tu vehículo."
                        serviceType={ServiceType.REVISION}
                        buttonText="Reservar Revisión"
                        onBookNowClick={onBookNowClick}
                    />
                    <ServiceCard
                        icon={<TireIcon className="w-8 h-8"/>}
                        title="Cambio de neumáticos a domicilio"
                        price="Precio según neumático y gama"
                        description="Cambiamos tus neumáticos donde lo necesites con nuestra furgoneta taller totalmente equipada."
                        features={[
                            "Servicio en tu domicilio, trabajo o donde prefieras.",
                            "Montaje, equilibrado y válvula nueva incluidos.",
                            "Tres rangos de calidad: Alta gama · Óptimo · Económico.",
                            "Asesoramiento profesional para elegir el mejor neumático."
                        ]}
                        notice="El precio final y el stock se confirman por email tras verificar la medida y disponibilidad."
                        serviceType={ServiceType.NEUMATICOS}
                        buttonText="Reservar Cambio de Neumáticos"
                        onBookNowClick={onBookNowClick}
                    />
                </div>
            </div>
        </section>
    );
};