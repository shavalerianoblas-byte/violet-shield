import React from 'react';
import '../../assets/global.css';

const TechDashboard = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: 'var(--night-black)', minHeight: '100vh' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ color: 'var(--lavender-light)', fontSize: '24px' }}>Aegis — Centro de Mando Técnico</h1>
        <span style={{ color: 'var(--success-green)' }}>● Cerebro Técnico Activo</span>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* MAPA DE RED COORDINADA */}
        <div className="glass-card" style={{ padding: '20px', position: 'relative', height: '500px' }}>
          <h3>Mapa de Red Coordinada (#AEG-2024-0847)</h3>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100%',
            background: 'radial-gradient(circle, rgba(152,130,172,0.1) 0%, rgba(12,9,16,1) 100%)' 
          }}>
            {/* Aquí iría la librería de grafos, por ahora simulamos el nodo central */}
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%', 
              backgroundColor: 'var(--violet-deep)', border: '2px solid var(--lavender-light)',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              boxShadow: '0 0 20px var(--lavender-mid)'
            }}>
              María R.
            </div>
            {/* Nodos bots alrededor (Simulados) */}
            <div style={{ position: 'absolute', top: '150px', right: '25%', color: 'var(--alert-red)' }}>@acc_8821 (Impacto 50%)</div>
          </div>
        </div>

        {/* PANEL DE TAKEDOWN */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3>Panel de Takedown Masivo</h3>
          <ul style={{ list-style: 'none', padding: 0 }}>
            {['IMAGE 0', 'IMAGE 1', 'IMAGE 2'].map((id) => (
              <li key={id} style={{ 
                padding: '10px', borderBottom: '1px solid var(--dark-purple)',
                display: 'flex', justifyContent: 'space-between' 
              }}>
                <span>{id}</span>
                <span style={{ color: 'var(--alert-red)' }}>Detectado</span>
              </li>
            ))}
          </ul>
          <button className="btn-primary" style={{ width: '100%', marginTop: '20px', backgroundColor: 'var(--success-green)', color: 'black', fontWeight: 'bold' }}>
            + Solicitar Takedown Masivo
          </button>
        </div>
      </div>
    </div>
  );
};

export default TechDashboard;