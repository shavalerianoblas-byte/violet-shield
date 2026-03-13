import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import './assets/global.css';
import ChatAsistente from './views/victim/ChatAsistente';

// Vistas temporales (placeholders)
const Dashboard = ({ role }) => <div style={{ padding: '40px', flex: 1 }}><h1>Dashboard {role}</h1><p>Bienvenida, María. Tu escudo está activo.</p></div>;

function App() {
  // Simulamos el rol actual: 'victim', 'tech' o 'legal'
  const [currentRole, setCurrentRole] = useState('victim');

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role={currentRole} />
      <main style={{ flex: 1, minHeight: '100vh' }}>
        {/* Aquí podrías usar React Router para cambiar de vista */}
        <Dashboard role={currentRole} />
        {currentRole === 'victim' && <ChatAsistente />}
        {/* Selector de rol para pruebas (Borrar al finalizar) */}
        <div style={{ position: 'fixed', bottom: 10, right: 10, display: 'flex', gap: '5px' }}>
          <button onClick={() => setCurrentRole('victim')}>Víctima</button>
          <button onClick={() => setCurrentRole('legal')}>Legal</button>
          <button onClick={() => setCurrentRole('tech')}>Técnico</button>
        </div>
      </main>
    </div>
  );
}

export default App;