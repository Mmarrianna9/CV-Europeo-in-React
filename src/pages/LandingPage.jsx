import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h1 className="text-5xl font-black text-slate-900 mb-4">
        Ciao, sono <span className="text-indigo-600">Marianna</span>
      </h1>
      <p className="text-xl text-slate-500 mb-8 max-w-2xl">
        Sviluppatrice Full-Stack appassionata di React e Java. Benvenuti nel mio portfolio personale.
      </p>
      <Link 
        to="/cv" 
        className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
      >
        Guarda il mio CV
      </Link>
    </div>
  );
};

export default LandingPage;