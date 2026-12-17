// Carga .env si existe (en Render las variables vienen del panel)
try { process.loadEnvFile(); } catch { /* sin .env */ }

const env = process.env;

if (!env.DATABASE_URL) {
  console.warn('[config] Falta DATABASE_URL. Copia .env.example a .env o define la variable.');
}

export const config = {
  port: Number(env.PORT || 3000),
  isProd: env.NODE_ENV === 'production',
  databaseUrl: env.DATABASE_URL,
  // DATABASE_SSL=true cuando te conectas a Render desde fuera (URL externa)
  databaseSsl: env.DATABASE_SSL === 'true',
  sessionDays: Number(env.SESSION_DAYS || 30),
  gemini: {
    apiKey: env.GEMINI_API_KEY || '',
    model: env.GEMINI_TTS_MODEL || 'gemini-3.8-flash-tts',
    voice: env.GEMINI_TTS_VOICE || 'Leda',
    style: env.GEMINI_TTS_STYLE
      || 'voz de niño pequeño, alegre y cariñosa; español latinoamericano; pronunciación muy clara y un poco lenta',
    sampleRate: Number(env.GEMINI_TTS_SAMPLE_RATE || 24000),
  },
  // Generar en segundo plano, al arrancar, los audios que falten
  pregenOnStart: env.AUDIO_PREGEN_ON_START === 'true',
  // Permitir generar al vuelo un audio que no esté en caché (solo textos del contenido)
  generateOnDemand: env.AUDIO_ON_DEMAND !== 'false',
};
