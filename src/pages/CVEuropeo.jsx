import React from 'react';
import { 
  Mail, Phone, MapPin, Github, Linkedin, 
  ExternalLink, Briefcase, GraduationCap, 
  Code2, Award, Download, Globe 
} from 'lucide-react';

const CVEuropeo = () => {
  // Dati centralizzati per facile modifica
  const dati = {
    nome: "Marianna",
    cognome: "Cognome", // Inserisci il tuo
    ruolo: "Full-Stack Developer | React & Java Specialist",
    contatti: {
      email: "marianna@esempio.it",
      telefono: "+39 123 456 7890",
      localita: "Treviso, Italia",
      github: "https://github.com/Mmarrianna9",
      linkedin: "https://linkedin.com/in/marianna",
    },
    competenze: [
      { nome: "React.js", livello: "90%" },
      { nome: "Java Spring Boot", livello: "85%" },
      { nome: "Tailwind CSS", livello: "95%" },
      { nome: "MySQL / PostgreSQL", livello: "80%" },
      { nome: "REST API Design", livello: "88%" }
    ],
    esperienze: [
      {
        titolo: "Sviluppatore Full-Stack (Project)",
        azienda: "ElettroPro Gestionale",
        periodo: "Gennaio 2026 - Presente",
        descrizione: "Progettazione e sviluppo di un'architettura microservizi per la gestione aziendale. Implementazione di rotte protette e gestione stato globale con React."
      },
      {
        titolo: "Web Developer Freelance",
        azienda: "Progetti Vari",
        periodo: "2024 - 2025",
        descrizione: "Sviluppo di landing page e piccole applicazioni web per clienti locali, ottimizzazione SEO e performance."
      }
    ],
    formazione: [
      {
        titolo: "Corso Intensivo Java Full-Stack",
        istituto: "Accademia Digitale",
        anno: "2023",
        note: "Focus su Spring Boot, Hibernate e architetture MVC."
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 animate-in fade-in duration-700">
      {/* Container Principale - Simile a un foglio A4 ma moderno */}
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden border border-slate-200">
        
        {/* HEADER - LOOK PREMIUM */}
        <header className="bg-slate-900 p-10 text-white flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
          {/* Decorazione di sfondo */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          
          <div className="relative z-10 text-center md:text-left">
            <h1 className="text-5xl font-black tracking-tighter italic">
              {dati.nome.toUpperCase()} <span className="text-indigo-400">{dati.cognome.toUpperCase()}</span>
            </h1>
            <p className="text-slate-400 font-medium text-lg mt-2 tracking-wide uppercase">
              {dati.ruolo}
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-3 text-sm font-medium">
            <a href={`mailto:${dati.contatti.email}`} className="flex items-center gap-3 hover:text-indigo-400 transition-colors">
              <Mail size={18} className="text-indigo-500" /> {dati.contatti.email}
            </a>
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-indigo-500" /> {dati.contatti.localita}
            </div>
            <div className="flex gap-4 mt-2">
              <a href={dati.contatti.github} target="_blank" className="p-2 bg-slate-800 rounded-lg hover:bg-indigo-600 transition-all">
                <Github size={20} />
              </a>
              <a href={dati.contatti.linkedin} target="_blank" className="p-2 bg-slate-800 rounded-lg hover:bg-indigo-600 transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* COLONNA SINISTRA - SIDEBAR */}
          <aside className="md:col-span-4 bg-slate-50 p-8 space-y-10 border-r border-slate-100">
            
            {/* SKILLS CON PROGRESS BAR */}
            <section>
              <h3 className="text-slate-900 font-black text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
                <Code2 size={18} className="text-indigo-600" /> Competenze
              </h3>
              <div className="space-y-5">
                {dati.competenze.map((skill) => (
                  <div key={skill.nome}>
                    <div className="flex justify-between text-xs font-bold mb-1 uppercase text-slate-500">
                      <span>{skill.nome}</span>
                      <span>{skill.livello}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-600 rounded-full transition-all duration-1000" 
                        style={{ width: skill.livello }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-slate-900 font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                <Globe size={18} className="text-indigo-600" /> Lingue
              </h3>
              <ul className="text-sm font-bold text-slate-600 space-y-2">
                <li>Italiano <span className="text-indigo-400">●●●●●</span></li>
                <li>Inglese <span className="text-indigo-400">●●●●○</span></li>
              </ul>
            </section>

          </aside>

          {/* COLONNA DESTRA - CONTENUTO PRINCIPALE */}
          <main className="md:col-span-8 p-10 space-y-12">
            
            {/* ESPERIENZA */}
            <section>
              <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <Briefcase size={28} className="text-indigo-600" /> Esperienza Professionale
              </h2>
              <div className="space-y-10">
                {dati.esperienze.map((exp, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-slate-100 group">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-white border-2 border-indigo-600 rounded-full group-hover:bg-indigo-600 transition-colors"></div>
                    <h4 className="text-xl font-bold text-slate-800">{exp.titolo}</h4>
                    <div className="text-indigo-600 font-bold text-sm mt-1">{exp.azienda} | {exp.periodo}</div>
                    <p className="mt-3 text-slate-600 leading-relaxed text-sm">
                      {exp.description || exp.descrizione}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* FORMAZIONE */}
            <section>
              <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <GraduationCap size={28} className="text-indigo-600" /> Istruzione e Corsi
              </h2>
              {dati.formazione.map((edu, index) => (
                <div key={index} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="font-bold text-lg text-slate-800">{edu.titolo}</h4>
                  <p className="text-indigo-600 font-bold text-sm">{edu.istituto} • {edu.anno}</p>
                  <p className="text-slate-500 text-sm mt-2 font-medium italic">{edu.note}</p>
                </div>
              ))}
            </section>

          </main>
        </div>

        {/* FOOTER AZIONI */}
        <footer className="bg-slate-900 p-6 flex justify-center gap-4">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-500 transition-all shadow-lg active:scale-95"
          >
            <Download size={20} /> Scarica CV in PDF
          </button>
        </footer>
      </div>
    </div>
  );
};

export default CVEuropeo;