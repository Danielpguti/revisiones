import React from 'react';
import { COMPANY_NAME, COMPANY_PHONE } from '../constants';

export const Header: React.FC = () => {
    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl md:text-2xl font-bold text-slate-900">{COMPANY_NAME}</h1>
                <div className="flex items-center gap-4">
                     <a href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`} className="hidden sm:flex items-center gap-2 text-slate-600 hover:text-cyan-600 font-semibold transition-colors">
                        <i className="fas fa-phone"></i>
                        <span>{COMPANY_PHONE}</span>
                    </a>
                </div>
            </div>
        </header>
    );
};