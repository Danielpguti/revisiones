import React, { useState } from 'react';
import { ServiceType } from '../types';

interface HeroProps {
    onBookNowClick: (service: ServiceType) => void;
    onAssistantClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookNowClick, onAssistantClick }) => {
    const [activeService, setActiveService] = useState<ServiceType>(ServiceType.REVISION);

    const isRevision = activeService === ServiceType.REVISION;

    const renderContent = () => {
        if (isRevision) {
            return {
                headline: "Tranquilidad en el Camino: Revisión Anual por Expertos",
                subheadline: "Diagnóstico profesional y mantenimiento integral para un rendimiento óptimo y una mayor seguridad en tu vehículo.",
                primaryCta: "Agendar mi Revisión Ahora",
                secondaryCta: "Hablar con un Experto",
                socialProof: (
                    <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-left">
                        <div>
                            <p className="font-bold text-slate-900">Certificado de Calidad</p>
                            <p className="text-sm text-slate-500">Mecánicos expertos y cualificados.</p>
                        </div>
                        <div>
                             <div className="flex items-center gap-1 text-amber-400">
                                <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star-half-alt"></i>
                            </div>
                            <p className="font-bold text-slate-900">Clientes Satisfechos</p>
                            <p className="text-sm text-slate-500">Valoración media de 4.8/5.</p>
                        </div>
                    </div>
                ),
                bgClass: "bg-slate-50",
                textClass: "text-slate-800"
            };
        } else { // Neumáticos
            return {
                headline: "Las Mejores Ofertas en Neumáticos, Montaje Incluido",
                subheadline: "Encuentra tus neumáticos de primeras marcas o económicos con montaje rápido y seguro en tu domicilio.",
                primaryCta: "Ver Ofertas y Reservar",
                secondaryCta: "Consultar Stock",
                socialProof: (
                     <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-left">
                         <div>
                            <p className="font-bold text-white">Más de 5,000</p>
                            <p className="text-sm text-slate-400">Neumáticos montados con éxito.</p>
                        </div>
                        <div>
                            <div className="flex items-center gap-1 text-amber-400">
                                <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                            </div>
                            <p className="font-bold text-white">4.9 de 250+ opiniones</p>
                            <p className="text-sm text-slate-400">En plataformas verificadas.</p>
                        </div>
                    </div>
                ),
                bgClass: "bg-slate-900",
                textClass: "text-white"
            };
        }
    };
    
    const content = renderContent();

    return (
        <section className={`relative transition-colors duration-500 ${content.bgClass}`}>
            <div className="container mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-32">
                <div className="max-w-4xl mx-auto md:mx-0 text-center md:text-left">
                    {/* Service Selector */}
                    <div className="inline-block p-1 rounded-full mb-8 ${isRevision ? 'bg-slate-200/60' : 'bg-black/20'}">
                        <div className="flex items-center gap-1">
                            <button onClick={() => setActiveService(ServiceType.REVISION)} className={`px-4 py-2 text-sm sm:px-6 sm:py-2.5 sm:text-base font-semibold rounded-full transition-colors ${isRevision ? 'bg-white text-slate-900 shadow-md' : isRevision ? 'text-slate-500 hover:text-slate-800' : 'text-slate-300 hover:text-white'}`}>
                                Revisión de Vehículo
                            </button>
                            <button onClick={() => setActiveService(ServiceType.NEUMATICOS)} className={`px-4 py-2 text-sm sm:px-6 sm:py-2.5 sm:text-base font-semibold rounded-full transition-colors ${!isRevision ? 'bg-white text-slate-900 shadow-md' : isRevision ? 'text-slate-500 hover:text-slate-800' : 'text-slate-300 hover:text-white'}`}>
                                Cambio de Neumáticos
                            </button>
                        </div>
                    </div>

                    <div className={`max-w-3xl ${content.textClass}`}>
                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">{content.headline}</h1>
                        <p className={`text-lg md:text-xl ${isRevision ? 'text-slate-600' : 'text-slate-300'} mb-10`}>{content.subheadline}</p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 mb-12 justify-center md:justify-start">
                            <button
                                onClick={() => onBookNowClick(activeService)}
                                className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 w-full sm:w-auto"
                            >
                                {content.primaryCta}
                            </button>
                            <button
                                onClick={onAssistantClick}
                                className={`font-bold py-4 px-8 rounded-lg text-lg transition-colors w-full sm:w-auto ${isRevision ? 'bg-slate-200 hover:bg-slate-300 text-slate-800' : 'bg-transparent border-2 border-slate-300 hover:bg-slate-700 text-slate-200'}`}
                            >
                                <i className="fas fa-robot mr-2"></i> {content.secondaryCta}
                            </button>
                        </div>
                        <div className="flex justify-center md:justify-start">
                           {content.socialProof}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};