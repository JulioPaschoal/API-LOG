/**
 * server.ts
 * Ponto de entrada: importa o app e liga o servidor HTTP.
 */
import { app } from "@/app";

// Em produção a hospedagem define PORT; localmente usa 3000
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
