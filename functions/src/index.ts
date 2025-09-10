import * as functions from 'firebase-functions';
import { Resend } from 'resend';
import * as cors from 'cors'; // Import cors

const resend = new Resend(process.env.RESEND_API_KEY);

// Initialize CORS middleware
const corsHandler = cors({ origin: true });

export const contactForm = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => { // Wrap your logic with corsHandler
    if (req.method !== 'POST') {
      return res.status(405).json({ message: 'Método no permitido' });
    }

    const { nombre, telefono, email, mensaje } = req.body;

    // Validación básica
    if (!nombre || !email || !telefono) {
      return res.status(400).json({ message: 'Faltan campos requeridos.' });
    }

    try {
      const data = await resend.emails.send({
        from: 'Formulario de Contacto <contacto@tudominio.com>',
        to: ['bortex159@zohomail.com'], // ✅ Tu correo de Zoho
        subject: `Nuevo mensaje de contacto: ${nombre}`,
        reply_to: email,
        html: `
          <h2>📩 Nuevo mensaje del sitio web</h2>
          <p><strong>Nombre:</strong> ${nombre}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Teléfono:</strong> ${telefono}</p>
          <p><strong>Mensaje:</strong> ${mensaje || 'Sin mensaje'}</p>
          <hr />
          <small>Formulario enviado desde tu sitio web.</small>
        `,
      });

      return res.status(200).json({ message: 'Correo enviado', data });
    } catch (error: any) {
      console.error('Error con Resend:', error);
      return res.status(500).json({
        message: 'Error interno',
        error: error.message
      });
    }
  });
});