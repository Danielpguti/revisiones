
import React from 'react';
import { COMPANY_NAME, COMPANY_PHONE, ADMIN_EMAIL } from '../constants';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-800 text-slate-300">
            <div className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">{COMPANY_NAME}</h3>
                        <p>Mecánica profesional a domicilio para ahorrarte tiempo y preocupaciones.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Contacto</h3>
                        <ul className="space-y-2">
                            <li><i className="fas fa-phone mr-2"></i> {COMPANY_PHONE}</li>
                            <li><i className="fas fa-envelope mr-2"></i> {ADMIN_EMAIL}</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Avisos Legales</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white">Política de Privacidad</a></li>
                            <li><a href="#" className="hover:text-white">Términos de Servicio</a></li>
                        </ul>
                    </div>
                </div>
                <div className="text-center border-t border-slate-700 mt-8 pt-8">
                    <p className="font-semibold text-amber-300 bg-amber-900/50 inline-block p-2 rounded-md">
                        Recordatorio: Todas las citas quedan pendientes de verificación por email con precio final y disponibilidad.
                    </p>
                    <p className="mt-4 text-slate-400">&copy; {new Date().getFullYear()} {COMPANY_NAME}. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};
