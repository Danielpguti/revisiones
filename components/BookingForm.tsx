import React, { useState, useEffect } from 'react';
import { ServiceType, TimeSlot, ServiceLocation, TireQuality, BookingData } from '../types';
import { sendBookingEmails } from '../services/emailService';

const initialFormData: BookingData = {
    serviceType: '',
    name: '',
    email: '',
    phone: '',
    address: '',
    date: '',
    timeSlot: '',
    serviceLocation: '',
    licensePlate: '',
    carBrand: '',
    carModel: '',
    carYear: '',
    observations: '',
    tireSize: '',
    tireQuality: '',
    tireCondition: '',
    agreedToVerification: false,
    agreedToPrivacy: false,
};

interface BookingFormProps {
    preselectedService: ServiceType | '';
}


export const BookingForm: React.FC<BookingFormProps> = ({ preselectedService }) => {
    const [formData, setFormData] = useState<BookingData>(initialFormData);
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [error, setError] = useState('');

    useEffect(() => {
        if (preselectedService) {
            setFormData(prev => ({ ...prev, serviceType: preselectedService }));
        }
    }, [preselectedService]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        
        if (type === 'checkbox') {
            const { checked } = e.target as HTMLInputElement;
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.agreedToVerification || !formData.agreedToPrivacy) {
            setError("Debes aceptar las condiciones para poder enviar la solicitud.");
            setStatus('error');
            return;
        }

        setStatus('loading');
        setError('');
        
        try {
            const result = await sendBookingEmails(formData);
            if (result.success) {
                setStatus('success');
                setFormData(initialFormData); // Reset form
            } else {
                throw new Error("Failed to send email.");
            }
        } catch (err) {
            setStatus('error');
            setError("Hubo un problema al enviar tu solicitud. Por favor, inténtalo de nuevo.");
        }
    };

    return (
        <section id="booking" className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Reserva tu cita</h2>
                        <p className="text-lg text-slate-600 mt-2">Completa el formulario y nos pondremos en contacto para confirmar.</p>
                    </div>

                    {status === 'success' ? (
                        <div className="bg-green-100 border-l-4 border-green-500 text-green-800 p-6 rounded-lg text-center">
                            <h3 className="text-2xl font-bold mb-2">¡Gracias! Hemos recibido tu solicitud.</h3>
                            <p className="font-semibold">Esto NO es una confirmación.</p>
                            <p>Te enviaremos un email para verificar la cita y el precio final (materiales/stock).</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6 bg-slate-50 p-8 rounded-xl shadow-lg">
                            {/* Service Selection */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <label className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${formData.serviceType === ServiceType.REVISION ? 'border-cyan-500 bg-cyan-50' : 'border-slate-300'}`}>
                                    <input type="radio" name="serviceType" value={ServiceType.REVISION} checked={formData.serviceType === ServiceType.REVISION} onChange={handleChange} className="sr-only"/>
                                    <span className="font-bold text-lg">Revisión del vehículo</span>
                                </label>
                                <label className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${formData.serviceType === ServiceType.NEUMATICOS ? 'border-cyan-500 bg-cyan-50' : 'border-slate-300'}`}>
                                    <input type="radio" name="serviceType" value={ServiceType.NEUMATICOS} checked={formData.serviceType === ServiceType.NEUMATICOS} onChange={handleChange} className="sr-only"/>
                                    <span className="font-bold text-lg">Cambio de neumáticos</span>
                                </label>
                            </div>

                            {formData.serviceType && (
                                <>
                                    {/* Contact & Date Info */}
                                    <h3 className="text-xl font-bold border-b pb-2 text-slate-700">1. Tus datos y cita</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <input type="text" name="name" placeholder="Nombre y apellidos" value={formData.name} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                        <input type="tel" name="phone" placeholder="Teléfono" value={formData.phone} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                        <input type="text" name="address" placeholder="Dirección del servicio" value={formData.address} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                        <input type="date" name="date" value={formData.date} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent" min={new Date().toISOString().split("T")[0]}/>
                                        <select name="timeSlot" value={formData.timeSlot} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent">
                                            <option value="">Franja horaria...</option>
                                            <option value={TimeSlot.MANANA}>{TimeSlot.MANANA}</option>
                                            <option value={TimeSlot.TARDE}>{TimeSlot.TARDE}</option>
                                        </select>
                                        <select name="serviceLocation" value={formData.serviceLocation} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full col-span-1 md:col-span-2 focus:ring-2 focus:ring-cyan-500 focus:border-transparent">
                                            <option value="">Preferencia de servicio...</option>
                                            <option value={ServiceLocation.RECOGIDA}>{ServiceLocation.RECOGIDA}</option>
                                            <option value={ServiceLocation.DOMICILIO}>{ServiceLocation.DOMICILIO}</option>
                                        </select>
                                    </div>

                                    {/* Vehicle Info */}
                                    <h3 className="text-xl font-bold border-b pb-2 text-slate-700">2. Datos del vehículo</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <input type="text" name="carBrand" placeholder="Marca" value={formData.carBrand} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                        <input type="text" name="carModel" placeholder="Modelo" value={formData.carModel} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                        <input type="text" name="carYear" placeholder="Año (aprox.)" value={formData.carYear} onChange={handleChange} required className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                        <input type="text" name="licensePlate" placeholder="Matrícula (opcional)" value={formData.licensePlate} onChange={handleChange} className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                    </div>
                                    
                                    {/* Conditional Fields */}
                                    {formData.serviceType === ServiceType.REVISION && (
                                        <>
                                          <h3 className="text-xl font-bold border-b pb-2 text-slate-700">3. Detalles de la revisión</h3>
                                          <textarea name="observations" placeholder="Observaciones del vehículo (ruidos, fallos, etc.)" value={formData.observations} onChange={handleChange} rows={4} className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"></textarea>
                                        </>
                                    )}
                                    {formData.serviceType === ServiceType.NEUMATICOS && (
                                        <>
                                            <h3 className="text-xl font-bold border-b pb-2 text-slate-700">3. Detalles de los neumáticos</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <input type="text" name="tireSize" placeholder="Medida (ej. 205/55 R16)" value={formData.tireSize} onChange={handleChange} className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                                <select name="tireQuality" value={formData.tireQuality} onChange={handleChange} className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-cyan-500 focus:border-transparent">
                                                    <option value="">Preferencia de gama...</option>
                                                    <option value={TireQuality.ALTA_GAMA}>{TireQuality.ALTA_GAMA}</option>
                                                    <option value={TireQuality.OPTIMO}>{TireQuality.OPTIMO}</option>
                                                    <option value={TireQuality.ECONOMICO}>{TireQuality.ECONOMICO}</option>
                                                </select>
                                                <input type="text" name="tireCondition" placeholder="Estado actual (desgaste, pinchazo...)" value={formData.tireCondition} onChange={handleChange} className="p-3 border border-slate-300 rounded-lg w-full md:col-span-2 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"/>
                                            </div>
                                        </>
                                    )}

                                    {/* Agreements & Submit */}
                                    <div className="space-y-4 pt-4 border-t">
                                        <label className="flex items-center">
                                            <input type="checkbox" name="agreedToVerification" checked={formData.agreedToVerification} onChange={handleChange} required className="h-5 w-5 text-cyan-600 border-slate-300 rounded focus:ring-cyan-500"/>
                                            <span className="ml-3 text-slate-700">Entiendo y acepto que esta cita está sujeta a verificación por email.</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input type="checkbox" name="agreedToPrivacy" checked={formData.agreedToPrivacy} onChange={handleChange} required className="h-5 w-5 text-cyan-600 border-slate-300 rounded focus:ring-cyan-500"/>
                                            <span className="ml-3 text-slate-700">Acepto la política de privacidad y el tratamiento de mis datos para esta gestión.</span>
                                        </label>
                                    </div>
                                    
                                    {status === 'error' && <p className="text-red-600 font-semibold">{error}</p>}
                                    
                                    <button type="submit" disabled={status === 'loading'} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors disabled:bg-slate-400">
                                        {status === 'loading' ? 'Enviando solicitud...' : 'Enviar Solicitud de Reserva'}
                                    </button>
                                </>
                            )}
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};