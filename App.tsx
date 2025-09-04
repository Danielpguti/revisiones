import React, { useState, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Services } from './components/Services';
import { BookingForm } from './components/BookingForm';
import { TrustBlocks } from './components/TrustBlocks';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { AiAssistant } from './components/AiAssistant';
import { ServiceType } from './types';

const App: React.FC = () => {
    const [isAssistantOpen, setIsAssistantOpen] = useState(false);
    const [selectedService, setSelectedService] = useState<ServiceType | ''>('');
    const bookingFormRef = useRef<HTMLDivElement>(null);

    const handleScrollToBooking = (service: ServiceType) => {
        setSelectedService(service);
        bookingFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleToggleAssistant = () => {
        setIsAssistantOpen(prev => !prev);
    };

    return (
        <div className="min-h-screen bg-white text-slate-800 font-sans">
            <Header />
            <main>
                <Hero onBookNowClick={handleScrollToBooking} onAssistantClick={handleToggleAssistant} />
                <HowItWorks />
                <Services onBookNowClick={handleScrollToBooking} />
                <div ref={bookingFormRef}>
                    <BookingForm preselectedService={selectedService} />
                </div>
                <TrustBlocks />
                <Faq />
            </main>
            <Footer />
            <AiAssistant isOpen={isAssistantOpen} onClose={handleToggleAssistant} />
        </div>
    );
};

export default App;