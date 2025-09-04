import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';
import { COMPANY_NAME, ADMIN_EMAIL } from '../constants';

// The API key is sourced exclusively from the `process.env.API_KEY` environment variable.
// This is a security best practice and assumes the environment is configured correctly.
let ai: GoogleGenAI | null = null;
if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
} else {
    console.error("API_KEY environment variable is not set. The AI assistant will not function.");
}

const model = "gemini-2.5-flash";

const systemInstruction = `Eres un asistente virtual para "${COMPANY_NAME}", un servicio de mecánica a domicilio.
Tu objetivo principal es ayudar a los usuarios a entender nuestros servicios y a iniciar una solicitud de reserva.
Nuestros servicios son: 1. Revisión/mantenimiento del vehículo (250€ mano de obra + recambios), y 2. Cambio de neumáticos a domicilio.
**Reglas CRÍTICAS:**
1.  **NUNCA confirmes una cita.** Todas las reservas están **"sujetas a verificación por email"**. Siempre debes recordárselo al usuario.
2.  Puedes responder preguntas frecuentes (FAQs) sobre precios, qué incluye cada servicio, zonas de cobertura (toda la comunidad), y tiempos aproximados (revisión: unas horas; neumáticos: 1-2 horas).
3.  Puedes guiar al usuario para reservar. Pide los datos necesarios: nombre, email, teléfono, servicio deseado, dirección, fecha y franja horaria preferida, y datos del vehículo.
4.  Cuando tengas suficientes datos para una reserva, genera un resumen claro y pregunta al usuario si quiere que enviemos la solicitud.
5.  Si el usuario confirma, finaliza la conversación con un mensaje como: "¡Perfecto! He enviado tu solicitud. Recibirás un correo con el resumen. Recuerda, nuestro equipo se pondrá en contacto por email para confirmar la cita, el precio final y la disponibilidad. ¡Gracias por confiar en nosotros!".
6.  Sé amable, profesional y directo. Habla en español de España.
7.  El email del administrador para reservas es ${ADMIN_EMAIL}.
8.  No inventes información que no se te ha proporcionado.
`;


// FIX: Refactored to use `ai.models.generateContent` for a stateless chat turn, which is more direct and avoids a bug where the last user message was being duplicated in the chat history.
export const getAssistantResponse = async (history: ChatMessage[]): Promise<string> => {
    if (!ai) {
        return "Lo siento, el servicio de asistente no está configurado correctamente. Por favor, utiliza el formulario de reserva.";
    }
    
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: history,
            config: {
                systemInstruction: systemInstruction,
            },
        });
        
        if (!response) {
            throw new Error('API returned no response.');
        }

        return response.text;
    } catch (error) {
        console.error("Error communicating with Gemini API:", error);
        return "Lo siento, estoy teniendo problemas para conectarme. Por favor, intenta de nuevo más tarde o utiliza el formulario de reserva.";
    }
};