import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Secure Server-Side Gemini API Proxy Plugin
// Never exposes the GEMINI_API_KEY to frontend code!
function geminiCopilotPlugin() {
  return {
    name: 'gemini-copilot-server-proxy',
    configureServer(server) {
      server.middlewares.use('/api/copilot', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');

          const apiKey = process.env.GEMINI_API_KEY;

          // If no key configured, report status gracefully so frontend activates verified grounded demo mode
          if (!apiKey || apiKey.trim() === '' || apiKey.includes('your-gemini')) {
            res.end(JSON.stringify({
              configured: false,
              mode: 'demo',
              message: 'Gemini API is not configured on the server. Campus Copilot is operating in verified Demo Knowledge Base mode.'
            }));
            return;
          }

          try {
            const parsed = JSON.parse(body || '{}');
            const prompt = parsed.prompt || '';
            const contextInfo = parsed.context || '';

            const systemInstruction = `You are Campus Copilot, the AI assistant for CampusIQ Smart Campus Management System. 
Provide concise, helpful, and friendly answers to students, faculty, and administrators.
If asked about maintenance or infrastructure issues (Wi-Fi, Equipment, Plumbing, Electrical, Cleaning), explain that they can report them via the 'Report Issue' button and provide actionable guidance.
Current campus context: ${contextInfo}`;

            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [
                  {
                    role: 'user',
                    parts: [{ text: `${systemInstruction}\n\nStudent Query: ${prompt}` }]
                  }
                ],
                generationConfig: {
                  temperature: 0.4,
                  maxOutputTokens: 600
                }
              })
            });

            if (!response.ok) {
              const errText = await response.text();
              console.error('Gemini API call failed:', response.status, errText);
              res.end(JSON.stringify({
                configured: true,
                error: true,
                mode: 'demo_fallback',
                message: 'Gemini API call failed. Using local verified knowledge base.'
              }));
              return;
            }

            const data = await response.json();
            const aiAnswer = data.candidates?.[0]?.content?.parts?.[0]?.text;

            res.end(JSON.stringify({
              configured: true,
              mode: 'live_ai',
              answer: aiAnswer
            }));
          } catch (err) {
            console.error('Copilot proxy error:', err);
            res.end(JSON.stringify({
              configured: true,
              error: true,
              mode: 'demo_fallback',
              message: err.message
            }));
          }
        });
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    geminiCopilotPlugin(),
    tailwindcss(),
    react()
  ],
});
