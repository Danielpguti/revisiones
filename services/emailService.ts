
import { BookingData } from '../types';
import { ADMIN_EMAIL, COMPANY_NAME } from '../constants';

// NOTE: This is a MOCK service. In a real-world application, you would make an API call
// to your backend, which would then securely send the emails.
// Never handle email sending directly on the frontend.

const getEmailStyles = () => `
    <style>
        body { font-family: sans-serif; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; }
        h1, h2 { color: #003366; }
        strong { color: #003366; }
        .warning { background-color: #fffbe6; border: 1px solid #ffe58f; padding: 15px; border-radius: 4px; font-weight: bold; text-align: center; }
        ul { list-style: none; padding: 0; }
        li { margin-bottom: 10px; }
    </style>
`;

const formatBookingDataAsHTML = (data: BookingData) => `
    <ul>
        <li><strong>Servicio:</strong> ${data.serviceType}</li>
        <li><strong>Nombre:</strong> ${data.name}</li>
        <li><strong>Email:</strong> ${data.email}</li>
        <li><strong>Teléfono:</strong> ${data.phone}</li>
        <li><strong>Dirección:</strong> ${data.address}</li>
        <li><strong>Fecha Preferida:</strong> ${data.date}</li>
        <li><strong>Franja Horaria:</strong> ${data.timeSlot}</li>
        <li><strong>Preferencia de Servicio:</strong> ${data.serviceLocation}</li>
    </ul>
    <h2>Datos del vehículo</h2>
    <ul>
        <li><strong>Matrícula:</strong> ${data.licensePlate || 'No proporcionada'}</li>
        <li><strong>Marca:</strong> ${data.carBrand}</li>
        <li><strong>Modelo:</strong> ${data.carModel}</li>
        <li><strong>Año (aprox.):</strong> ${data.carYear}</li>
    </ul>
    ${data.serviceType === 'Revisión del vehículo' ? `
        <h2>Observaciones</h2>
        <p>${data.observations || 'Sin observaciones.'}</p>
    ` : ''}
    ${data.serviceType === 'Cambio de neumáticos a domicilio' ? `
        <h2>Detalles Neumáticos</h2>
        <ul>
            <li><strong>Medida:</strong> ${data.tireSize || 'No proporcionada'}</li>
            <li><strong>Gama Preferida:</strong> ${data.tireQuality || 'No especificada'}</li>
            <li><strong>Estado Actual:</strong> ${data.tireCondition || 'No especificado'}</li>
        </ul>
    ` : ''}
`;

export const sendBookingEmails = async (data: BookingData) => {
    console.log("Simulating email sending...");

    // Email to Admin
    const adminSubject = `[Nueva reserva] ${data.serviceType} - ${data.date} - ${data.name}`;
    const adminBody = `
        <html>
        <head>${getEmailStyles()}</head>
        <body>
            <div class="container">
                <h1>Nueva Solicitud de Reserva</h1>
                <p>Has recibido una nueva solicitud de reserva a través de la web.</p>
                ${formatBookingDataAsHTML(data)}
                <hr>
                <p><strong>IP:</strong> (simulated) 127.0.0.1</p>
                <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
                <p><strong>Acción requerida:</strong> Revisa la solicitud y responde a este email para aceptar/rechazar y coordinar con el cliente.</p>
            </div>
        </body>
        </html>
    `;

    console.log("--- EMAIL TO ADMIN ---");
    console.log(`To: ${ADMIN_EMAIL}`);
    console.log(`Subject: ${adminSubject}`);
    console.log("Body:", adminBody);

    // Email to Client
    const clientSubject = `Hemos recibido tu solicitud de reserva en ${COMPANY_NAME}`;
    const clientBody = `
        <html>
        <head>${getEmailStyles()}</head>
        <body>
            <div class="container">
                <h1>¡Gracias, ${data.name}!</h1>
                <p>Hemos recibido correctamente tu solicitud de reserva. Aquí tienes un resumen:</p>
                ${formatBookingDataAsHTML(data)}
                <div class="warning">
                    <p>ESTE EMAIL NO ES UNA CONFIRMACIÓN.</p>
                    <p>Tu cita debe ser verificada por nuestro equipo.</p>
                </div>
                <h2>Próximos pasos:</h2>
                <p>Nuestro equipo revisará tu solicitud y te contactará por email en las próximas horas para confirmar la disponibilidad, el precio final (incluyendo materiales y/o stock de neumáticos) y todos los detalles.</p>
                <p>Si tenemos alguna duda, te contactaremos.</p>
                <p>Gracias por confiar en ${COMPANY_NAME}.</p>
            </div>
        </body>
        </html>
    `;
    
    console.log("--- EMAIL TO CLIENT ---");
    console.log(`To: ${data.email}`);
    console.log(`Subject: ${clientSubject}`);
    console.log("Body:", clientBody);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true };
};
