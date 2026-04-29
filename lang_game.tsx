import { useState, useEffect, useRef } from "react";

const LANG = {
  japanese: {
    color: "#be123c",
    light: "#fff1f2",
    flag: "🇯🇵",
    label: "Japanese",
    weeks: [
      { week: 1, theme: "Greetings & Introductions", vocab: [
        { word: "こんにちは", rom: "Konnichiwa", eng: "Hello" },
        { word: "おはよう", rom: "Ohayou", eng: "Good morning" },
        { word: "こんばんは", rom: "Konbanwa", eng: "Good evening" },
        { word: "ありがとう", rom: "Arigatou", eng: "Thank you" },
        { word: "すみません", rom: "Sumimasen", eng: "Excuse me" },
        { word: "はじめまして", rom: "Hajimemashite", eng: "Nice to meet you" },
      ]},
      { week: 2, theme: "Numbers 1–10", vocab: [
        { word: "いち", rom: "Ichi", eng: "1" },
        { word: "に", rom: "Ni", eng: "2" },
        { word: "さん", rom: "San", eng: "3" },
        { word: "し/よん", rom: "Shi/Yon", eng: "4" },
        { word: "ご", rom: "Go", eng: "5" },
        { word: "ろく", rom: "Roku", eng: "6" },
      ]},
      { week: 3, theme: "Colors", vocab: [
        { word: "あか", rom: "Aka", eng: "Red" },
        { word: "あお", rom: "Ao", eng: "Blue" },
        { word: "きいろ", rom: "Kiiro", eng: "Yellow" },
        { word: "みどり", rom: "Midori", eng: "Green" },
        { word: "しろ", rom: "Shiro", eng: "White" },
        { word: "くろ", rom: "Kuro", eng: "Black" },
      ]},
      { week: 4, theme: "Food & Drinks", vocab: [
        { word: "みず", rom: "Mizu", eng: "Water" },
        { word: "ごはん", rom: "Gohan", eng: "Rice/Meal" },
        { word: "パン", rom: "Pan", eng: "Bread" },
        { word: "さかな", rom: "Sakana", eng: "Fish" },
        { word: "にく", rom: "Niku", eng: "Meat" },
        { word: "おちゃ", rom: "Ocha", eng: "Tea" },
      ]},
    ]
  },
  spanish: {
    color: "#b45309",
    light: "#fffbeb",
    flag: "🇪🇸",
    label: "Spanish",
    weeks: [
      { week: 1, theme: "Greetings & Introductions", vocab: [
        { word: "Hola", rom: "OH-lah", eng: "Hello" },
        { word: "Buenos días", rom: "BWAY-nos DEE-as", eng: "Good morning" },
        { word: "Buenas noches", rom: "BWAY-nas NO-ches", eng: "Good evening" },
        { word: "Gracias", rom: "GRA-see-as", eng: "Thank you" },
        { word: "Perdón", rom: "per-DON", eng: "Excuse me" },
        { word: "Mucho gusto", rom: "MOO-cho GOOS-to", eng: "Nice to meet you" },
      ]},
      { week: 2, theme: "Numbers 1–10", vocab: [
        { word: "Uno", rom: "OO-no", eng: "1" },
        { word: "Dos", rom: "dohs", eng: "2" },
        { word: "Tres", rom: "trehs", eng: "3" },
        { word: "Cuatro", rom: "KWAH-tro", eng: "4" },
        { word: "Cinco", rom: "SINK-oh", eng: "5" },
        { word: "Seis", rom: "says", eng: "6" },
      ]},
      { week: 3, theme: "Colors", vocab: [
        { word: "Rojo", rom: "ROH-ho", eng: "Red" },
        { word: "Azul", rom: "ah-SOOL", eng: "Blue" },
        { word: "Amarillo", rom: "ah-mah-REE-yo", eng: "Yellow" },
        { word: "Verde", rom: "VEHR-deh", eng: "Green" },
        { word: "Blanco", rom: "BLAHN-co", eng: "White" },
        { word: "Negro", rom: "NEH-gro", eng: "Black" },
      ]},
      { week: 4, theme: "Food & Drinks", vocab: [
        { word: "Agua", rom: "AH-gwah", eng: "Water" },
        { word: "Arroz", rom: "ah-ROHS", eng: "Rice" },
        { word: "Pan", rom: "pahn", eng: "Bread" },
        { word: "Pescado", rom: "pes-KAH-do", eng: "Fish" },
        { word: "Carne", rom: "KAR-neh", eng: "Meat" },
        { word: "Té", rom: "teh", eng: "Tea" },
      ]},
    ]
  }
};

const CURRICULUM = [
  { month: 1, weeks: "1–4", topics: ["Greetings & Introductions", "Numbers 1–20", "Colors", "Food & Drinks"] },
  { month: 2, weeks: "5–8", topics: ["Family Members", "Days & Months", "Basic Verbs", "School Supplies"] },
  { month: 3, weeks: "9–12", topics: ["Body Parts", "Weather", "Hobbies & Sports", "Travel & Directions"] },
  { month: 4, weeks: "13–16", topics: ["Shopping", "Emotions & Feelings", "Animals", "Present Tense Sentences"] },
  { month: 5, weeks: "17–20", topics: ["Past Tense Intro", "Future Plans", "Culture & Traditions", "Story Building"] },
  { month: 6, weeks: "21–24", topics: ["Conversation Practice", "Reading Passages", "Final Review", "Fluency Challenge"] },
];

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

export default function App() {
  const [lang, setLang] = useState("japanese");
  const [screen, setScreen] = useState("home"); // home | flashcard | quiz | match | test | progress
  const [weekIdx, setWeekIdx] = useState(0);
  const [scores, setScores] = useState({ japanese: {}, spanish: {} });
  const [streak, setStreak] = useState(0);

  const data = LANG[lang];
  const weekData = data.weeks[weekIdx] || data.weeks[0];

  function addScore(lang, week, pts) {
    setScores(s => ({
      ...s,
      [lang]: { ...s[lang], [week]: (s[lang][week] || 0) + pts }
    }));
  }

  const totalScore = Object.values(scores[lang]).reduce((a, b) => a + b, 0);

  return (
    <div style={{ fontFamily: "var(--font-sans)", maxWidth: 680, margin: "0 auto", padding: "1rem 0" }}>
      <h2 style={{ fontSize: 22, fontWeight: 500, margin: "0 0 4px", color: "var(--color-text-primary)" }}>
        {data.flag} Language Learning Academy
      </h2>
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "0 0 1.25rem" }}>
        6-month high school program · {data.label} mode
      </p>

      {/* Language toggle */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["japanese","spanish"].map(l => (
          <button key={l} onClick={() => { setLang(l); setScreen("home"); }}
            style={{ padding: "6px 16px", borderRadius: "var(--border-radius-md)", border: `1.5px solid ${lang===l ? LANG[l].color : "var(--color-border-tertiary)"}`,
              background: lang===l ? LANG[l].light : "var(--color-background-primary)",
              color: lang===l ? LANG[l].color : "var(--color-text-secondary)",
              fontWeight: lang===l ? 500 : 400, cursor: "pointer", fontSize: 14 }}>
            {LANG[l].flag} {LANG[l].label}
          </button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>Score: <b style={{ color: data.color }}>{totalScore}</b></span>
          <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>Streak: <b style={{ color: "#16a34a" }}>{streak}</b></span>
        </div>
      </div>

      {/* Week selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {data.weeks.map((w, i) => (
          <button key={i} onClick={() => { setWeekIdx(i); setScreen("home"); }}
            style={{ padding: "4px 12px", borderRadius: "var(--border-radius-md)", border: `1px solid ${weekIdx===i ? data.color : "var(--color-border-tertiary)"}`,
              background: weekIdx===i ? data.light : "transparent",
              color: weekIdx===i ? data.color : "var(--color-text-secondary)",
              fontSize: 13, cursor: "pointer" }}>
            Week {w.week}
          </button>
        ))}
      </div>

      {screen === "home" && <HomeScreen lang={lang} data={data} weekData={weekData} setScreen={setScreen} curriculum={CURRICULUM} accentColor={data.color} />}
      {screen === "flashcard" && <Flashcard weekData={weekData} lang={lang} accentColor={data.color} back={() => setScreen("home")} onScore={(p) => { addScore(lang, weekData.week, p); setStreak(s => s+1); }} />}
      {screen === "quiz" && <Quiz weekData={weekData} lang={lang} accentColor={data.color} back={() => setScreen("home")} onScore={(p) => { addScore(lang, weekData.week, p); }} />}
      {screen === "match" && <Match weekData={weekData} lang={lang} accentColor={data.color} back={() => setScreen("home")} onScore={(p) => { addScore(lang, weekData.week, p); setStreak(s => s+1); }} />}
      {screen === "test" && <WeeklyTest weekData={weekData} lang={lang} accentColor={data.color} back={() => setScreen("home")} onScore={(p) => addScore(lang, weekData.week, p)} />}
      {screen === "progress" && <Progress curriculum={CURRICULUM} scores={scores} lang={lang} accentColor={data.color} back={() => setScreen("home")} />}
    </div>
  );
}

function HomeScreen({ lang, data, weekData, setScreen, curriculum, accentColor }) {
  const activities = [
    { id: "flashcard", icon: "◈", label: "Flashcards", desc: "Review vocabulary cards" },
    { id: "quiz", icon: "◉", label: "Quiz", desc: "Multiple choice test" },
    { id: "match", icon: "◫", label: "Match", desc: "Match pairs" },
    { id: "test", icon: "◎", label: "Weekly Test", desc: "Full week assessment" },
    { id: "progress", icon: "◷", label: "My Progress", desc: "View 6-month roadmap" },
  ];
  return (
    <div>
      <div style={{ background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-lg)", padding: "1rem 1.25rem", marginBottom: 20, border: "0.5px solid var(--color-border-tertiary)" }}>
        <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: 1 }}>Current Unit</p>
        <p style={{ fontSize: 18, fontWeight: 500, margin: "0 0 2px", color: "var(--color-text-primary)" }}>Week {weekData.week} — {weekData.theme}</p>
        <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0 }}>{weekData.vocab.length} vocabulary words · {data.label}</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 20 }}>
        {activities.map(a => (
          <button key={a.id} onClick={() => setScreen(a.id)}
            style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: "var(--border-radius-lg)", padding: "1rem", textAlign: "left", cursor: "pointer" }}>
            <div style={{ fontSize: 22, marginBottom: 6, color: accentColor }}>{a.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 2 }}>{a.label}</div>
            <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{a.desc}</div>
          </button>
        ))}
      </div>
      <TeacherTip lang={lang} week={weekData.week} theme={weekData.theme} accentColor={accentColor} />
    </div>
  );
}

function TeacherTip({ lang, week, theme, accentColor }) {
  const tips = {
    japanese: {
      1: "Start by listening to native speakers greet each other. Japanese intonation is flat — resist the urge to add English stress patterns!",
      2: "In Japanese, numbers change depending on what you're counting. For now, master the base numbers — you'll build on them every week.",
      3: "Colors in Japanese can also act as verbs! 'Akai' means 'is red'. This will make more sense as we build sentences.",
      4: "Japanese food words are often loanwords from other languages — like 'pan' from Portuguese. Look out for these katakana shortcuts!"
    },
    spanish: {
      1: "Spanish greetings change based on time of day. When in doubt, 'Hola' works everywhere — just like 'Hi' in English.",
      2: "Spanish numbers are phonetically regular — once you know the patterns, 1–100 comes quickly. Say them out loud daily!",
      3: "Adjectives in Spanish agree with the noun's gender. Colors will be your first taste of this — we'll master it together.",
      4: "Food vocabulary is incredibly motivating to learn. Try labeling things in your kitchen with sticky notes in Spanish this week!"
    }
  };
  const tip = tips[lang]?.[week] || "Great progress! Consistency is the key — even 15 minutes a day adds up to fluency over 6 months.";
  return (
    <div style={{ border: `1px solid ${accentColor}30`, borderLeft: `3px solid ${accentColor}`, background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)", padding: "12px 16px" }}>
      <p style={{ fontSize: 12, fontWeight: 500, color: accentColor, margin: "0 0 4px", textTransform: "uppercase", letterSpacing: 0.8 }}>Teacher's Tip · Week {week}</p>
      <p style={{ fontSize: 14, color: "var(--color-text-primary)", margin: 0, lineHeight: 1.6 }}>{tip}</p>
    </div>
  );
}

function Flashcard({ weekData, lang, accentColor, back, onScore }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);
  const vocab = weekData.vocab;
  const card = vocab[idx];

  function next(knew) {
    if (knew) onScore(10);
    if (idx + 1 >= vocab.length) setDone(true);
    else { setIdx(i => i + 1); setFlipped(false); }
  }

  if (done) return <Completion msg="Flashcards complete!" back={back} />;

  return (
    <div>
      <BackBtn back={back} />
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 12 }}>Card {idx + 1} of {vocab.length} · {weekData.theme}</p>
      <div onClick={() => setFlipped(f => !f)}
        style={{ background: flipped ? accentColor : "var(--color-background-primary)", border: `1.5px solid ${accentColor}`,
          borderRadius: "var(--border-radius-lg)", padding: "2.5rem 1.5rem", textAlign: "center", cursor: "pointer",
          minHeight: 160, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginBottom: 16, transition: "background 0.2s" }}>
        {!flipped ? (
          <>
            <div style={{ fontSize: 36, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 8 }}>{card.word}</div>
            <div style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>{card.rom}</div>
            <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginTop: 12 }}>Tap to reveal meaning</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 28, fontWeight: 500, color: "#fff", marginBottom: 8 }}>{card.eng}</div>
            <div style={{ fontSize: 15, color: "rgba(255,255,255,0.8)" }}>{card.word} · {card.rom}</div>
          </>
        )}
      </div>
      {flipped && (
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => next(false)} style={{ flex: 1, padding: "10px", borderRadius: "var(--border-radius-md)", border: "1px solid var(--color-border-tertiary)", background: "transparent", cursor: "pointer", color: "var(--color-text-secondary)" }}>Didn't know</button>
          <button onClick={() => next(true)} style={{ flex: 1, padding: "10px", borderRadius: "var(--border-radius-md)", border: `1px solid ${accentColor}`, background: accentColor, color: "#fff", cursor: "pointer", fontWeight: 500 }}>Got it! +10</button>
        </div>
      )}
    </div>
  );
}

function Quiz({ weekData, lang, accentColor, back, onScore }) {
  const vocab = weekData.vocab;
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const questions = vocab.map(v => {
    const wrongs = shuffle(vocab.filter(x => x.word !== v.word)).slice(0, 3).map(x => x.eng);
    const opts = shuffle([v.eng, ...wrongs]);
    return { prompt: v.word, rom: v.rom, answer: v.eng, opts };
  });

  const q = questions[qIdx];

  function pick(opt) {
    if (selected) return;
    setSelected(opt);
    if (opt === q.answer) { setScore(s => s + 20); onScore(20); }
  }

  function next() {
    if (qIdx + 1 >= questions.length) setDone(true);
    else { setQIdx(i => i + 1); setSelected(null); }
  }

  if (done) return <Completion msg={`Quiz done! Score: ${score}/${questions.length * 20}`} back={back} />;

  return (
    <div>
      <BackBtn back={back} />
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 16 }}>Question {qIdx + 1} of {questions.length}</p>
      <div style={{ background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-lg)", padding: "1.5rem", marginBottom: 20, textAlign: "center" }}>
        <div style={{ fontSize: 32, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 4 }}>{q.prompt}</div>
        <div style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>{q.rom}</div>
        <div style={{ fontSize: 13, color: "var(--color-text-tertiary)", marginTop: 8 }}>What does this mean?</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {q.opts.map(opt => {
          let bg = "var(--color-background-primary)";
          let border = "0.5px solid var(--color-border-tertiary)";
          let color = "var(--color-text-primary)";
          if (selected) {
            if (opt === q.answer) { bg = "#dcfce7"; border = "1.5px solid #16a34a"; color = "#15803d"; }
            else if (opt === selected && opt !== q.answer) { bg = "#fee2e2"; border = "1.5px solid #dc2626"; color = "#b91c1c"; }
          }
          return (
            <button key={opt} onClick={() => pick(opt)}
              style={{ padding: "12px", borderRadius: "var(--border-radius-md)", border, background: bg, color, cursor: selected ? "default" : "pointer", fontSize: 15, fontWeight: selected && opt === q.answer ? 500 : 400 }}>
              {opt}
            </button>
          );
        })}
      </div>
      {selected && <button onClick={next} style={{ marginTop: 16, width: "100%", padding: "10px", borderRadius: "var(--border-radius-md)", background: accentColor, color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>Next →</button>}
    </div>
  );
}

function Match({ weekData, lang, accentColor, back, onScore }) {
  const vocab = weekData.vocab.slice(0, 4);
  const [left] = useState(shuffle(vocab.map(v => ({ id: v.word, text: v.word }))));
  const [right] = useState(shuffle(vocab.map(v => ({ id: v.word, text: v.eng }))));
  const [selLeft, setSelLeft] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState([]);
  const [done, setDone] = useState(false);

  function pickLeft(id) { if (matched.includes(id)) return; setSelLeft(id); setWrong([]); }
  function pickRight(id) {
    if (!selLeft || matched.includes(id)) return;
    if (selLeft === id) {
      const m = [...matched, id];
      setMatched(m);
      onScore(25);
      setSelLeft(null);
      if (m.length === vocab.length) setTimeout(() => setDone(true), 600);
    } else {
      setWrong([selLeft, id]);
      setTimeout(() => { setWrong([]); setSelLeft(null); }, 800);
    }
  }

  if (done) return <Completion msg="All matched! Perfect score!" back={back} />;

  function btnStyle(id, isLeft) {
    const isMatched = matched.includes(id);
    const isSel = isLeft ? selLeft === id : false;
    const isWrong = wrong.includes(id);
    return {
      padding: "10px 14px", borderRadius: "var(--border-radius-md)", cursor: "pointer", fontSize: 14, width: "100%",
      background: isMatched ? "#dcfce7" : isWrong ? "#fee2e2" : isSel ? accentColor : "var(--color-background-primary)",
      border: `1.5px solid ${isMatched ? "#16a34a" : isWrong ? "#dc2626" : isSel ? accentColor : "var(--color-border-tertiary)"}`,
      color: isMatched ? "#15803d" : isWrong ? "#b91c1c" : isSel ? "#fff" : "var(--color-text-primary)"
    };
  }

  return (
    <div>
      <BackBtn back={back} />
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 16 }}>Match each word to its meaning</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {left.map(l => <button key={l.id} onClick={() => pickLeft(l.id)} style={btnStyle(l.id, true)}>{l.text}</button>)}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {right.map(r => <button key={r.id} onClick={() => pickRight(r.id)} style={btnStyle(r.id, false)}>{r.text}</button>)}
        </div>
      </div>
      <p style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginTop: 12 }}>Select from the left, then match on the right</p>
    </div>
  );
}

function WeeklyTest({ weekData, lang, accentColor, back, onScore }) {
  const vocab = weekData.vocab;
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function submit() {
    let pts = 0;
    vocab.forEach(v => {
      const ans = (answers[v.word] || "").trim().toLowerCase();
      if (ans === v.eng.toLowerCase() || ans === v.rom.toLowerCase()) pts += 15;
    });
    onScore(pts);
    setSubmitted(true);
  }

  const correct = vocab.filter(v => {
    const ans = (answers[v.word] || "").trim().toLowerCase();
    return ans === v.eng.toLowerCase() || ans === v.rom.toLowerCase();
  }).length;

  return (
    <div>
      <BackBtn back={back} />
      <div style={{ background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-lg)", padding: "1rem 1.25rem", marginBottom: 20, border: "0.5px solid var(--color-border-tertiary)" }}>
        <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "0 0 2px", textTransform: "uppercase", letterSpacing: 1 }}>Weekly Test</p>
        <p style={{ fontSize: 16, fontWeight: 500, margin: 0, color: "var(--color-text-primary)" }}>Week {weekData.week} — {weekData.theme}</p>
      </div>
      <p style={{ fontSize: 14, color: "var(--color-text-secondary)", marginBottom: 16 }}>Type the English meaning or pronunciation for each word:</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {vocab.map(v => {
          const ans = (answers[v.word] || "").trim().toLowerCase();
          const isCorrect = submitted && (ans === v.eng.toLowerCase() || ans === v.rom.toLowerCase());
          const isWrong = submitted && !isCorrect;
          return (
            <div key={v.word} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px",
              background: submitted ? (isCorrect ? "#dcfce7" : "#fee2e2") : "var(--color-background-primary)",
              border: `0.5px solid ${submitted ? (isCorrect ? "#16a34a" : "#dc2626") : "var(--color-border-tertiary)"}`,
              borderRadius: "var(--border-radius-md)" }}>
              <span style={{ fontSize: 20, minWidth: 80, color: "var(--color-text-primary)", fontWeight: 500 }}>{v.word}</span>
              <input value={answers[v.word] || ""} onChange={e => setAnswers(a => ({ ...a, [v.word]: e.target.value }))}
                disabled={submitted} placeholder="Your answer..."
                style={{ flex: 1, fontSize: 14, padding: "6px 10px", borderRadius: 6, border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)" }} />
              {submitted && <span style={{ fontSize: 13, color: isCorrect ? "#15803d" : "#b91c1c", minWidth: 80 }}>{isCorrect ? "Correct!" : `→ ${v.eng}`}</span>}
            </div>
          );
        })}
      </div>
      {!submitted
        ? <button onClick={submit} style={{ marginTop: 20, width: "100%", padding: "12px", borderRadius: "var(--border-radius-md)", background: accentColor, color: "#fff", border: "none", cursor: "pointer", fontWeight: 500, fontSize: 15 }}>Submit Test</button>
        : <div style={{ marginTop: 20, textAlign: "center", padding: "1.25rem", background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-lg)", border: "0.5px solid var(--color-border-tertiary)" }}>
            <p style={{ fontSize: 24, fontWeight: 500, margin: "0 0 4px", color: "var(--color-text-primary)" }}>{correct}/{vocab.length}</p>
            <p style={{ fontSize: 14, color: "var(--color-text-secondary)", margin: "0 0 12px" }}>{correct === vocab.length ? "Perfect score! Excellent work!" : correct >= vocab.length / 2 ? "Good effort — review the missed ones!" : "Keep practicing — you'll get there!"}</p>
            <button onClick={back} style={{ padding: "8px 20px", borderRadius: "var(--border-radius-md)", border: `1px solid ${accentColor}`, color: accentColor, background: "transparent", cursor: "pointer" }}>Back to activities</button>
          </div>
      }
    </div>
  );
}

function Progress({ curriculum, scores, lang, accentColor, back }) {
  return (
    <div>
      <BackBtn back={back} />
      <p style={{ fontSize: 15, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 4 }}>6-Month Roadmap — {LANG[lang].label}</p>
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 20 }}>Your journey from beginner to conversational fluency</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {curriculum.map((m, i) => {
          const weekNums = [1,2,3,4].map(w => w + (m.month-1)*4);
          const earnedPts = weekNums.reduce((s, w) => s + (scores[lang][w] || 0), 0);
          const maxPts = 200;
          const pct = Math.min(100, Math.round((earnedPts / maxPts) * 100));
          return (
            <div key={i} style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1rem 1.25rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)" }}>Month {m.month} · Weeks {m.weeks}</span>
                <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{pct}% complete</span>
              </div>
              <div style={{ background: "var(--color-background-tertiary)", borderRadius: 99, height: 6, marginBottom: 8, overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", background: accentColor, borderRadius: 99, transition: "width 0.4s" }} />
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {m.topics.map(t => (
                  <span key={t} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 99, background: "var(--color-background-secondary)", color: "var(--color-text-secondary)", border: "0.5px solid var(--color-border-tertiary)" }}>{t}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Completion({ msg, back }) {
  return (
    <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>★</div>
      <p style={{ fontSize: 20, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 8 }}>{msg}</p>
      <p style={{ fontSize: 14, color: "var(--color-text-secondary)", marginBottom: 20 }}>Points added to your score!</p>
      <button onClick={back} style={{ padding: "10px 24px", borderRadius: "var(--border-radius-md)", border: "1px solid var(--color-border-secondary)", background: "transparent", cursor: "pointer", color: "var(--color-text-primary)" }}>Back to activities</button>
    </div>
  );
}

function BackBtn({ back }) {
  return <button onClick={back} style={{ marginBottom: 16, fontSize: 13, color: "var(--color-text-secondary)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>← Back</button>;
}
