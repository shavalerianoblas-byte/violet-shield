import React from 'react';
import '../assets/global.css';

const Sidebar = ({ role }) => {
  return (
    <div style={{ width: '250px', height: '100vh', background: 'var(--dark-purple)', padding: '20px', borderRight: '1px solid var(--violet-deep)' }}>
      <h2 style={{ color: 'var(--lavender-light)' }}>Violet Shield</h2>
      <p style={{ fontSize: '12px', color: 'var(--lavender-mid)' }}>Grupo: Hack'n Violet</p>
      
      <nav style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {role === 'victim' && (
          <>
            <div className="nav-item">🏠 Inicio</div>
            <div className="nav-item">⚠️ Reportar Incidente</div>
            <div className="nav-item">📂 Mi Caso</div>
          </>
        )}
        
        {role === 'legal' && (
          <>
            <div className="nav-item">📥 Inbox de Casos</div>
            <div className="nav-item">⚖️ Gestión de Evidencias</div>
            <div className="nav-item">✍️ Firmas</div>
          </>
        )}

        {role === 'tech' && (
          <>
            <div className="nav-item">🌐 Mando Técnico</div>
            <div className="nav-item">📊 Analítica de IA</div>
            <div className="nav-item">⚙️ Umbrales</div>
          </>
        )}
      </nav>
    </div>
  );
};

export default Sidebar;