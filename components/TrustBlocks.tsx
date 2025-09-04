import React from 'react';

const Review: React.FC<{ name: string; text: string; rating: number }> = ({ name, text, rating }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center mb-2">
            {[...Array(5)].map((_, i) => (
                <i key={i} className={`fas fa-star ${i < rating ? 'text-amber-400' : 'text-slate-300'}`}></i>
            ))}
        </div>
        <p className="text-slate-600 italic mb-4">"{text}"</p>
        <p className="font-bold text-slate-800">- {name}</p>
    </div>
);


export const TrustBlocks: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Confianza y Garantía</h2>
                    <p className="text-lg text-slate-600 mt-2">La tranquilidad de un trabajo bien hecho.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <Review name="Carlos G." text="Servicio impecable. Recogieron el coche en mi oficina y me lo devolvieron por la tarde. Súper cómodo y profesional." rating={5} />
                    <Review name="Laura M." text="El cambio de neumáticos en casa es una maravilla. Rápidos, limpios y a buen precio. Totalmente recomendables." rating={5} />
                    <Review name="Javier P." text="Tenía un ruido raro y lo solucionaron. El informe que te dan es muy claro. Muy contento con la revisión." rating={4} />
                </div>

                <div className="grid md:grid-cols-2 gap-8 text-center">
                    <div className="bg-cyan-50 p-8 rounded-lg">
                        <h3 className="text-2xl font-bold text-cyan-800 mb-2">Garantía de Servicio</h3>
                        <p className="text-cyan-700">Todas nuestras intervenciones están garantizadas. Utilizamos recambios de calidad y seguimos las especificaciones del fabricante.</p>
                    </div>
                     <div className="bg-cyan-50 p-8 rounded-lg">
                        <h3 className="text-2xl font-bold text-cyan-800 mb-2">Compromiso de Puntualidad</h3>
                        <p className="text-cyan-700">Valoramos tu tiempo. Si por nuestra causa no llegamos a la hora acordada, te ofrecemos una solución alternativa o una nueva cita prioritaria.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};