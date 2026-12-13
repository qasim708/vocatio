"use client";

import { useState, type FormEvent } from "react";
import { BarChart3, FileText, Globe2, MessageSquareText, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/config/site";

type Tool = "cv" | "letter" | "assessment" | "interview" | "linkedin";

export function AICareerHub({ locale }: { locale: Locale }) {
  const german = locale === "de";
  const [tool, setTool] = useState<Tool>("cv");
  const tools: { id: Tool; label: string; icon: typeof FileText }[] = [
    { id: "cv", label: german ? "CV-Analyse" : "CV analysis", icon: BarChart3 },
    { id: "letter", label: german ? "Anschreiben" : "Cover letter", icon: FileText },
    { id: "assessment", label: german ? "Karrierecheck" : "Career assessment", icon: Sparkles },
    { id: "interview", label: german ? "Interview-Simulator" : "Interview simulator", icon: MessageSquareText },
    { id: "linkedin", label: german ? "LinkedIn-Optimierung" : "LinkedIn optimizer", icon: Globe2 },
  ];

  return (
    <section className="bg-mist py-12 sm:py-16">
      <Container>
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-gold/30 bg-gold/10 px-5 py-4">
          <p className="text-sm font-bold text-navy">{german ? "Demomodus – KI-Ergebnisse werden lokal simuliert." : "Demo mode – AI results are simulated locally."}</p>
          <span className="hidden rounded-full bg-white px-3 py-1 text-xs font-bold text-teal sm:inline">API-ready</span>
        </div>
        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <nav className="h-fit rounded-[1.5rem] border border-navy/8 bg-white p-3" aria-label={german ? "KI-Werkzeuge" : "AI tools"}>
            {tools.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-current={tool === id ? "page" : undefined}
                onClick={() => setTool(id)}
                className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-4 text-left text-sm font-bold ${tool === id ? "bg-navy text-white" : "text-navy hover:bg-mist"}`}
              >
                <Icon size={18} className={tool === id ? "text-gold" : "text-teal"} />
                {label}
              </button>
            ))}
          </nav>
          <div className="min-h-[460px] rounded-[1.75rem] border border-navy/8 bg-white p-6 sm:p-8">
            {tool === "cv" && <CVAnalyzer german={german} />}
            {tool === "letter" && <CoverLetterGenerator german={german} />}
            {tool === "assessment" && <CareerAssessment german={german} />}
            {tool === "interview" && <InterviewSimulator german={german} />}
            {tool === "linkedin" && <LinkedInOptimizer german={german} />}
          </div>
        </div>
      </Container>
    </section>
  );
}

function CVAnalyzer({ german }: { german: boolean }) {
  const [result, setResult] = useState(false);
  const [fileName, setFileName] = useState("");
  return (
    <div>
      <h2 className="text-2xl font-black text-navy">{german ? "KI-CV-Analyse" : "AI CV analysis"}</h2>
      <label className="mt-6 block text-sm font-bold text-navy">
        {german ? "CV-Datei (PDF oder DOCX)" : "CV file (PDF or DOCX)"}
        <input
          type="file"
          accept=".pdf,.doc,.docx,application/pdf"
          onChange={(event) => { setFileName(event.target.files?.[0]?.name ?? ""); setResult(false); }}
          className="mt-2 block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-mist file:px-4 file:py-3 file:font-bold file:text-navy"
        />
      </label>
      <button type="button" disabled={!fileName} onClick={() => setResult(true)} className="mt-5 min-h-12 rounded-full bg-gold px-6 text-sm font-black text-navy disabled:cursor-not-allowed disabled:opacity-50">
        {german ? "Demo-Analyse starten" : "Start demo analysis"}
      </button>
      {result && (
        <div className="mt-8 grid gap-5 sm:grid-cols-[160px_1fr]">
          <div className="grid aspect-square place-items-center rounded-full border-[12px] border-teal/20 bg-mist">
            <div className="text-center"><strong className="block text-4xl text-navy">78</strong><span className="text-xs font-bold text-slate">/ 100</span></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <ResultCard title={german ? "Stärken" : "Strengths"} text={german ? "Klarer Aufbau, verständliche Erfahrung und professionelle Struktur." : "Clear structure, understandable experience and professional formatting."} />
            <ResultCard title={german ? "Verbesserung" : "Improvement"} text={german ? "Fügen Sie messbare Ergebnisse und gezielte Schlüsselbegriffe hinzu." : "Add measurable achievements and targeted keywords."} />
          </div>
        </div>
      )}
    </div>
  );
}

function CoverLetterGenerator({ german }: { german: boolean }) {
  const [name, setName] = useState("");
  const [job, setJob] = useState("");
  const [skills, setSkills] = useState("");
  const [result, setResult] = useState("");
  function generate(event: FormEvent) {
    event.preventDefault();
    setResult(german
      ? `Sehr geehrte Damen und Herren,\n\nmit großem Interesse bewerbe ich mich als ${job || "Fachkraft"}. Meine Erfahrung und meine Fähigkeiten in ${skills || "meinem Tätigkeitsfeld"} motivieren mich, einen belastbaren Beitrag zum Unternehmen zu leisten.\n\nMeine ${name || "persönliche"} Arbeitsweise verbindet Struktur, Kommunikation und Verlässlichkeit. Gerne bespreche ich meine Eignung in einem persönlichen Gespräch.\n\nMit freundlichen Grüßen\n${name || ""}`
      : `Dear Hiring Team,\n\nI am pleased to apply for the position of ${job || "professional role"}. My experience and skills in ${skills || "my field"} enable me to contribute in a structured and reliable way.\n\nI combine practical expertise with clear communication and would welcome the opportunity to discuss my suitability in a personal conversation.\n\nKind regards,\n${name || ""}`);
  }
  return (
    <form onSubmit={generate}>
      <h2 className="text-2xl font-black text-navy">{german ? "Anschreiben-Assistent" : "Cover letter assistant"}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <TextField label={german ? "Ihr Name" : "Your name"} value={name} onChange={setName} />
        <TextField label={german ? "Zielposition" : "Target role"} value={job} onChange={setJob} />
        <div className="sm:col-span-2"><TextField label={german ? "Ihre wichtigsten Fähigkeiten" : "Your key skills"} value={skills} onChange={setSkills} /></div>
      </div>
      <button type="submit" className="mt-5 min-h-12 rounded-full bg-gold px-6 text-sm font-black text-navy">{german ? "Entwurf erstellen" : "Create draft"}</button>
      {result && <textarea aria-label={german ? "Generiertes Anschreiben" : "Generated cover letter"} value={result} onChange={(event) => setResult(event.target.value)} rows={12} className="mt-6 w-full rounded-xl border border-navy/15 p-4 text-sm leading-7" />}
    </form>
  );
}

function CareerAssessment({ german }: { german: boolean }) {
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const [result, setResult] = useState(false);
  const questions = german
    ? ["Welche Arbeit entspricht Ihnen am besten?", "Was möchten Sie weiterentwickeln?", "Wie möchten Sie arbeiten?"]
    : ["Which kind of work suits you best?", "What would you like to develop?", "How do you prefer to work?"];
  const options = german
    ? [["Strukturierte Projekte", "Menschen unterstützen", "Technische Lösungen"], ["Kommunikation", "Analytisches Denken", "Führung"], ["Im Team", "Hybrid", "Selbstständig"]]
    : [["Structured projects", "Supporting people", "Technical solutions"], ["Communication", "Analytical thinking", "Leadership"], ["In a team", "Hybrid", "Independently"]];
  return (
    <div>
      <h2 className="text-2xl font-black text-navy">{german ? "Karriereassessment" : "Career assessment"}</h2>
      <div className="mt-6 space-y-5">
        {questions.map((question, index) => (
          <fieldset key={question} className="rounded-xl border border-navy/10 p-4">
            <legend className="px-2 text-sm font-bold text-navy">{question}</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {options[index].map((option) => (
                <button key={option} type="button" aria-pressed={answers[index] === option} onClick={() => setAnswers((current) => current.map((value, answerIndex) => answerIndex === index ? option : value))} className={`min-h-11 rounded-xl border px-3 text-xs font-bold ${answers[index] === option ? "border-teal bg-teal text-white" : "border-navy/10 text-navy"}`}>{option}</button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <button type="button" disabled={answers.some((answer) => !answer)} onClick={() => setResult(true)} className="mt-5 min-h-12 rounded-full bg-gold px-6 text-sm font-black text-navy disabled:opacity-50">{german ? "Perspektiven anzeigen" : "Show recommendations"}</button>
      {result && <div className="mt-6 rounded-2xl bg-mist p-5 text-sm leading-7 text-navy"><strong>{german ? "Passende Richtungen:" : "Possible directions:"}</strong> {german ? "Beratung, Personalmanagement, Projektkoordination oder eine berufliche Rolle mit klaren Kommunikationsaufgaben." : "Consulting, human resources, project coordination or a role with clear communication responsibilities."}</div>}
    </div>
  );
}

function InterviewSimulator({ german }: { german: boolean }) {
  const [started, setStarted] = useState(false);
  const questions = german
    ? ["Warum möchten Sie in dieser Position arbeiten?", "Beschreiben Sie eine Situation, in der Sie erfolgreich kommuniziert haben.", "Welche Stärke möchten Sie in Ihrem nächsten Job gezielt einsetzen?"]
    : ["Why do you want this role?", "Describe a situation where you communicated successfully.", "Which strength would you like to use in your next role?"];
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  return (
    <div>
      <h2 className="text-2xl font-black text-navy">{german ? "Interview-Simulator" : "Interview simulator"}</h2>
      {!started ? (
        <button type="button" onClick={() => setStarted(true)} className="mt-6 min-h-12 rounded-full bg-gold px-6 text-sm font-black text-navy">{german ? "Übung starten" : "Start practice"}</button>
      ) : (
        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal">{german ? `Frage ${index + 1} von ${questions.length}` : `Question ${index + 1} of ${questions.length}`}</p>
          <h3 className="mt-3 text-xl font-black text-navy">{questions[index]}</h3>
          <textarea value={answer} onChange={(event) => setAnswer(event.target.value)} rows={5} className="mt-5 w-full rounded-xl border border-navy/15 p-4" placeholder={german ? "Ihre Antwort üben…" : "Practice your answer…"} />
          {answer.length > 20 && <p className="mt-3 rounded-xl bg-mist p-4 text-sm leading-7 text-slate">{german ? "Starker Ansatz: Strukturieren Sie die Antwort mit Situation, eigener Rolle, konkreter Handlung und Ergebnis." : "Strong approach: structure the answer around situation, your role, specific action and result."}</p>}
          <button type="button" disabled={!answer} onClick={() => { setIndex((current) => Math.min(current + 1, questions.length - 1)); setAnswer(""); }} className="mt-5 min-h-12 rounded-full bg-navy px-6 text-sm font-bold text-white disabled:opacity-50">{german ? "Nächste Frage" : "Next question"}</button>
        </div>
      )}
    </div>
  );
}

function LinkedInOptimizer({ german }: { german: boolean }) {
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState("");
  const [result, setResult] = useState(false);
  return (
    <div>
      <h2 className="text-2xl font-black text-navy">{german ? "LinkedIn-Profil optimieren" : "Optimise LinkedIn profile"}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <TextField label={german ? "Aktuelle oder Zielrolle" : "Current or target role"} value={role} onChange={setRole} />
        <TextField label={german ? "Hauptkompetenzen" : "Core skills"} value={skills} onChange={setSkills} />
      </div>
      <button type="button" onClick={() => setResult(true)} disabled={!role && !skills} className="mt-5 min-h-12 rounded-full bg-gold px-6 text-sm font-black text-navy disabled:opacity-50">{german ? "Vorschläge anzeigen" : "Show suggestions"}</button>
      {result && (
        <div className="mt-6 space-y-3">
          <ResultCard title={german ? "Headline" : "Headline"} text={`${role || (german ? "Fachkraft" : "Professional")} | ${skills || (german ? "Strategie, Kommunikation und Umsetzung" : "Strategy, communication and delivery")}`} />
          <ResultCard title={german ? "Profiltext" : "Profile summary"} text={german ? "Beschreiben Sie zuerst den Nutzen Ihrer Arbeit, danach Ihre Erfahrung und Ihre fachlichen Schwerpunkte." : "Describe the value of your work first, then your experience and professional focus areas."} />
        </div>
      )}
    </div>
  );
}

function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-bold text-navy">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-navy/15 px-4" />
    </label>
  );
}

function ResultCard({ title, text }: { title: string; text: string }) {
  return <article className="rounded-xl bg-mist p-5"><h3 className="font-black text-navy">{title}</h3><p className="mt-2 text-sm leading-6 text-slate">{text}</p></article>;
}
