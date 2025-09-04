
import React, { useState } from 'react';

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left py-4 px-2"
            >
                <h3 className="text-lg font-semibold text-slate-800">{question}</h3>
                <i className={`fas fa-chevron-down transform transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>
            {isOpen && (
                <div className="p-4 bg-slate-50">
                    <p className="text-slate-600">{answer}</p>
                </div>
            )}
        </div>
    );
};

export const Faq: React.FC = () => {
    const faqData = [
        {
            q: "¿Qué incluye la revisión de 250 €?",
            a: "El precio de 250 € corresponde a la mano de obra de nuestra revisión estándar. Incluye el cambio de aceite y filtros (aceite, aire, habitáculo) y una inspección de 30 puntos clave. Los recambios y materiales (aceite, filtros, etc.) se facturan aparte, ya que varían según el modelo del vehículo."
        },
        {
            q: "¿La recogida/entrega tiene coste?",
            a: "No, el servicio de recogida y entrega en tu domicilio o lugar de trabajo está incluido como un plus en nuestro servicio de revisión, sin coste adicional en nuestra zona de servicio principal."
        },
        {
            q: "¿Qué pasa si no sé la medida del neumático?",
            a: "No te preocupes. Puedes encontrarla en el lateral del neumático (ej. 205/55 R16) o en la ficha técnica del vehículo. Si no la encuentras, indícalo en el formulario y te ayudaremos a identificarla antes de confirmar la cita."
        },
        {
            q: "¿Cuánto tarda una intervención típica?",
            a: "Un cambio de neumáticos a domicilio suele tardar entre 1 y 2 horas. Una revisión completa, incluyendo recogida y entrega, ocupa una jornada laboral (te lo recogemos por la mañana y lo devolvemos por la tarde)."
        },
        {
            q: "¿Está confirmada mi cita al enviar el formulario?",
            a: "No. Al enviar el formulario o finalizar con el asistente, has enviado una solicitud de reserva. Nuestro equipo debe verificar la disponibilidad y los detalles, y te enviará un email de confirmación definitivo. Tu cita no es firme hasta que recibas ese correo."
        },
        {
            q: "¿Cómo se calcula el precio final?",
            a: "El precio final se compone de la mano de obra (fija en el caso de la revisión) más el coste de los materiales (recambios, aceite, neumáticos). Siempre te enviaremos un presupuesto detallado por email para tu aprobación antes de realizar cualquier trabajo."
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Preguntas Frecuentes</h2>
                </div>
                <div className="max-w-3xl mx-auto">
                    {faqData.map((item, index) => (
                        <FaqItem key={index} question={item.q} answer={item.a} />
                    ))}
                </div>
            </div>
        </section>
    );
};
