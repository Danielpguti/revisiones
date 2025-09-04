
import React from 'react';

const Step: React.FC<{ number: string; title: string; description: string; icon: string }> = ({ number, title, description, icon }) => (
    <div className="relative text-center md:text-left">
        <div className="flex justify-center md:justify-start items-center mb-4">
            <div className="flex-shrink-0 w-16 h-16 bg-cyan-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
               <i className={`fas ${icon}`}></i>
            </div>
            <div className="ml-4">
                <h3 className="text-xl font-bold text-slate-800">{title}</h3>
            </div>
        </div>
        <p className="text-slate-600">{description}</p>
    </div>
);


export const HowItWorks: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">¿Cómo funciona?</h2>
                    <p className="text-lg text-slate-600 mt-2">Tu coche listo en 3 sencillos pasos.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                   <Step number="1" icon="fa-calendar-check" title="Elige y reserva" description="Selecciona el servicio que necesitas y la franja horaria que mejor te venga."/>
                   <Step number="2" icon="fa-truck-pickup" title="Nos desplazamos" description="Recogemos tu coche en tu trabajo o domicilio, o realizamos el servicio allí mismo."/>
                   <Step number="3" icon="fa-clipboard-list" title="Entrega e informe" description="Te devolvemos el coche con un informe detallado. La confirmación final es siempre por email."/>
                </div>
            </div>
        </section>
    );
};
