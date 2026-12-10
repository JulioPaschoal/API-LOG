/**
 * server.ts
 * Ponto de entrada: importa o app e liga o servidor HTTP.
 */
import 'dotenv/config'; // carrega o .env antes de qualquer outro import

import { app } from '@/app';

// Em produção a hospedagem define PORT; localmente usa 3000
const PORT = Number(process.env.PORT) || 3000;

// Liga o servidor HTTP
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});
