import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout & UI
import NavbarDinamica from './components/NavbarDinamica';
import LandingPage from './pages/LandingPage';
import CVEuropeo from './pages/CVEuropeo';
/* import Login from './pages/areas/Login'; */

const App = () => {
  // Stato utente: lo manteniamo solo per farti gestire il sito o vedere aree private in futuro
  const [user, setUser] = useState({ 
    nome: "Marianna", 
    email: "admin@example.it", 
    ruolo: "DEVELOPER" 
  });

  const handleLogout = () => setUser(null);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
        
        {/* Navbar semplificata: la mostriamo sempre per navigare tra Home e CV */}
        <NavbarDinamica user={user} onLogout={handleLogout} />

        <main className="flex-grow pt-16 pb-12 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Routes>
              {/* La Home diventerà la tua presentazione */}
              <Route path="/" element={<LandingPage user={user} />} />
              
              {/* Il cuore del progetto: il tuo CV */}
              <Route path="/cv" element={<CVEuropeo />} />

              {/* Login (opzionale, se vuoi un'area admin per caricare nuovi progetti) */}
              <Route 
                path="/login" 
                element={user ? <Navigate to="/cv" /> : <Login setUser={setUser} />} 
              />

              {/* Se qualcuno sbaglia URL, lo riportiamo al CV */}
              <Route path="*" element={<Navigate to="/cv" />} />
            </Routes>
          </div>
        </main>

        <footer className="py-10 text-center border-t border-slate-200 bg-white/50 print:hidden">
          <div className="flex flex-col items-center gap-2">
            <span className="text-indigo-600 font-black text-xl tracking-tighter italic">
              <span className="text-slate-800 tracking-normal">MARIANNA</span>
            </span>
            <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">
              Full-Stack Developer Portfolio • 2026
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;