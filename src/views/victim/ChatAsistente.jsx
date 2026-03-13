import React, { useState } from 'react';
import '../../assets/global.css';

const ChatAsistente = () => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hola, soy el asistente de Aegis. Aquí estás segura y lo que me cuentes es completamente confidencial. 💜' },
    { role: 'bot', text: '¿Qué te pasó? Puedes escribirlo con tus palabras o elegir una opción.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Mensaje del usuario
    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');

    // Lógica de respuesta automática (Simulando IA)
    setTimeout(() => {
      let botReply = "Entiendo, eso debe sentirse muy invasivo. Gracias por contarme. 💜";
      
      if (input.toLowerCase().includes("video") || input.toLowerCase().includes("cara")) {
        botReply = "Lo que describes suena a un deepfake — un video generado con IA usando tu imagen sin tu consentimiento. Es una forma seria de acoso y tiene solución. ¿En qué plataforma lo encontraste?";
      }

      setMessages([...newMessages, { role: 'bot', text: botReply }]);
    }, 1000);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: 'var(--lavender-light)' }}>Reportar incidente</h2>
      <p style={{ color: 'var(--lavender-mid)', marginBottom: '30px' }}>Cuéntanos qué pasó — estamos aquí para ayudarte</p>

      <div className="glass-card" style={{ height: '500px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Área de mensajes */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: m.role === 'user' ? 'var(--violet-deep)' : 'var(--dark-purple)',
              padding: '12px 18px',
              borderRadius: '15px',
              maxWidth: '70%',
              fontSize: '14px',
              lineHeight: '1.5',
              border: m.role === 'bot' ? '1px solid var(--lavender-mid)' : 'none'
            }}>
              {m.text}
            </div>
          ))}
        </div>

        {/* Input de texto */}
        <div style={{ padding: '20px', background: 'rgba(0,0,0,0.2)', display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe aquí con total confianza..."
            style={{ 
              flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid var(--violet-deep)',
              backgroundColor: 'var(--night-black)', color: 'white' 
            }}
          />
          <button onClick={handleSend} className="btn-primary" style={{ backgroundColor: 'var(--lavender-mid)' }}>
            Enviar
          </button>
        </div>
      </div>

      {/* Sugerencias rápidas (Imagen 2) */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
        <button className="glass-card" style={{ padding: '8px 15px', fontSize: '12px', cursor: 'pointer' }}>😰 Estoy asustada pero bien</button>
        <button className="glass-card" style={{ padding: '8px 15px', fontSize: '12px', cursor: 'pointer' }}>🆘 Necesito apoyo ahora</button>
        <button className="glass-card" style={{ padding: '8px 15px', fontSize: '12px', cursor: 'pointer' }}>📋 Documentar primero</button>
      </div>
    </div>
  );
};

export default ChatAsistente;