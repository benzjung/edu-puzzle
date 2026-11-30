import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import Puzzle2D from './components/Puzzle2D.jsx';
import QuizScreen from './components/QuizScreen.jsx';
import ResultsScreen from './components/ResultsScreen.jsx';
import { difficulties, modes, subjects } from './data/gameData.js';
import { getLeaderboard, getPlayerName, saveLeaderboardResult, savePlayerName } from './lib/storage.js';

const Puzzle3D = lazy(() => import('./components/Puzzle3D.jsx'));
const LEGACY_SUBJECT_NAMES = {
  Science: 'วิทยาศาสตร์',
  Mathematics: 'คณิตศาสตร์',
  Technology: 'เทคโนโลยีและคอมพิวเตอร์',
  English: 'ภาษาอังกฤษ',
  'Social Studies': 'สังคมศึกษา',
  'Art & Creativity': 'ศิลปะและความคิดสร้างสรรค์',
};

function formatTime(seconds) {
  return `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
}

function formatThaiDate(date) {
  return new Intl.DateTimeFormat('th-TH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

function App() {
  const [screen, setScreen] = useState('home');
  const [subject, setSubject] = useState(subjects[0]);
  const [difficulty, setDifficulty] = useState(difficulties[0]);
  const [mode, setMode] = useState(modes[0]);
  const [gameDuration, setGameDuration] = useState(difficulties[0].duration);
  const [timeLeft, setTimeLeft] = useState(difficulties[0].duration);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [gameRound, setGameRound] = useState(0);
  const [playerName, setPlayerName] = useState('นักแก้ปริศนา');
  const [nameDraft, setNameDraft] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);
  const [result, setResult] = useState(null);
  const [gameDetails, setGameDetails] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [nameSaved, setNameSaved] = useState(false);

  useEffect(() => {
    Promise.all([getPlayerName(), getLeaderboard()])
      .then(([savedName, entries]) => {
        setPlayerName(savedName);
        setNameDraft(savedName);
        setLeaderboard(entries);
      })
      .catch((error) => {
        console.error('Could not load saved player data.', error);
        setLoadError('โหลดข้อมูลผู้เล่นไม่สำเร็จ แต่คุณยังเล่นรอบนี้ได้');
      });
  }, []);

  useEffect(() => {
    if (screen !== 'game' || isPaused || timeLeft <= 0) return undefined;
    const timerId = window.setInterval(() => setTimeLeft((remaining) => Math.max(0, remaining - 1)), 1000);
    return () => window.clearInterval(timerId);
  }, [screen, timeLeft, isPaused]);

  const changeScore = useCallback((update) => setScore(update), []);
  const finishPuzzle = useCallback((details) => {
    setGameDetails(details);
    setScreen('quiz');
  }, []);

  const averageScore = useMemo(() => {
    if (!leaderboard.length) return 0;
    return Math.round(leaderboard.reduce((sum, entry) => sum + entry.score, 0) / leaderboard.length);
  }, [leaderboard]);

  const totalPoints = useMemo(() => leaderboard.reduce((sum, entry) => sum + entry.score, 0), [leaderboard]);
  const completedChallenges = useMemo(() => leaderboard.reduce((sum, entry) => sum + (entry.completedLevels || 1), 0), [leaderboard]);

  function startGame() {
    setTimeLeft(gameDuration);
    setScore(0);
    setGameDetails(null);
    setIsPaused(false);
    setGameRound((round) => round + 1);
    setScreen('game');
  }

  function restartGame() {
    setTimeLeft(gameDuration);
    setScore(0);
    setGameDetails(null);
    setIsPaused(false);
    setGameRound((round) => round + 1);
    setScreen('game');
  }

  function startFeaturedChallenge() {
    setSubject(subjects[0]);
    setDifficulty(difficulties[0]);
    setMode(modes[0]);
    setGameDuration(difficulties[0].duration);
    setTimeLeft(difficulties[0].duration);
    setScore(0);
    setGameDetails(null);
    setIsPaused(false);
    setGameRound((round) => round + 1);
    setScreen('game');
  }

  async function finishQuiz({ quizScore, correctAnswers, incorrectAnswers }) {
    const timeBonus = Math.floor(timeLeft / 10) * 10;
    const totalScore = score + quizScore + timeBonus;
    const resultEntry = {
      playerName,
      score: totalScore,
      puzzleScore: score,
      quizScore,
      timeBonus,
      completedLevels: 1,
      durationSeconds: gameDuration - timeLeft,
      subject: subject.name,
      difficulty: difficulty.name,
      mode: mode.id,
      correctAnswers,
      incorrectAnswers,
      puzzleCompletionPercentage: 100,
      puzzleMoves: gameDetails?.moves || 0,
      hintsUsed: gameDetails?.hints || 0,
      wrongPlacements: gameDetails?.wrong || 0,
      completedAt: new Date().toISOString(),
    };
    try {
      const entries = await saveLeaderboardResult(resultEntry);
      setLeaderboard(entries);
      setResult({ ...resultEntry, totalScore });
      setScreen('results');
    } catch (error) {
      console.error('Could not save this game result.', error);
      setLoadError('บันทึกผลการแข่งขันไม่สำเร็จ แต่คะแนนของคุณยังแสดงอยู่ที่นี่');
      setResult({ ...resultEntry, totalScore });
      setScreen('results');
    }
  }

  async function saveName(event) {
    event.preventDefault();
    try {
      const saved = await savePlayerName(nameDraft);
      setPlayerName(saved);
      setNameDraft(saved);
      setNameSaved(true);
      window.setTimeout(() => setNameSaved(false), 2200);
    } catch (error) {
      console.error('Could not save the player name.', error);
      setLoadError('บันทึกชื่อไม่สำเร็จ กรุณาลองอีกครั้ง');
    }
  }

  function openLeaderboard() {
    getLeaderboard().then(setLeaderboard).catch((error) => {
      console.error('Could not refresh the leaderboard.', error);
      setLoadError('โหลดตารางคะแนนไม่สำเร็จ');
    });
    setScreen('leaderboard');
  }

  function selectSubject(nextSubject) {
    setSubject(nextSubject);
    setScreen('difficulty');
  }

  const nav = [
    { id: 'home', title: 'หน้าหลัก', icon: '⌂' },
    { id: 'leaderboard', title: 'ตารางคะแนน', icon: '🏆' },
    { id: 'profile', title: 'โปรไฟล์ของฉัน', icon: '◉' },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button type="button" className="brand-lockup" onClick={() => setScreen('home')} aria-label="Edu Puzzle หน้าหลัก">
          <span className="brand-mark">e<span>✦</span></span>
          <span className="brand-name">edu<span>puzzle</span></span>
        </button>
        <div className="sidebar-section-label">เมนู</div>
        <nav className="side-nav" aria-label="เมนูหลัก">
          {nav.map((item) => (
            <button type="button" key={item.id} className={`nav-item ${screen === item.id || (item.id === 'home' && ['subjects', 'difficulty', 'instructions', 'game', 'quiz', 'results'].includes(screen)) ? 'is-active' : ''}`} onClick={item.id === 'leaderboard' ? openLeaderboard : () => setScreen(item.id)}>
              <span className="nav-icon">{item.icon}</span>{item.title}
              {item.id === 'home' && <span className="nav-chevron">›</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-sticker">✨</div>
          <strong>ความอยากรู้อยากเห็นเหมาะกับคุณที่สุด</strong>
          <span>เรียนรู้ต่อไป ทีละชิ้นส่วน</span>
          <button type="button" className="sidebar-play" onClick={() => setScreen('subjects')}>เริ่มเกม <span>→</span></button>
          <div className="sidebar-player">
            <div className="avatar">{playerName.slice(0, 1).toUpperCase()}</div>
            <div><strong>{playerName}</strong><span>ผู้เรียนช่างสงสัย</span></div>
            <button type="button" aria-label="เปิดโปรไฟล์" onClick={() => setScreen('profile')}>···</button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>พื้นที่การเรียนรู้</span><span className="breadcrumb-divider">/</span><strong>{screen === 'home' ? 'ภาพรวม' : screenLabel(screen)}</strong>
          </div>
          <div className="topbar-actions">
            <span className="streak-chip">🔥 เล่นต่อเนื่อง <strong>3</strong> วัน</span>
            <button type="button" className="top-profile" onClick={() => setScreen('profile')}><span className="avatar avatar-small">{playerName.slice(0, 1).toUpperCase()}</span><strong>{playerName}</strong><span>⌄</span></button>
          </div>
        </header>

        {loadError && <div className="notice-banner" role="status">{loadError}<button type="button" onClick={() => setLoadError('')} aria-label="ปิด">×</button></div>}

        {screen === 'home' && (
          <div className="page-content dashboard-page">
            <section className="welcome-row">
              <div><p className="eyebrow">{formatThaiDate(new Date())}</p><h1>พร้อมค้นพบเรื่อง <span>น่าอัศจรรย์</span> แล้วหรือยัง {playerName.split(' ')[0]}?</h1><p className="welcome-copy">เริ่มต้นเรียนรู้ทักษะใหม่ ทีละชิ้นส่วนปริศนา</p></div>
              <div className="welcome-doodle" aria-hidden="true"><div className="doodle-sun">✦</div><div className="doodle-planet">◉</div><span>✧</span></div>
            </section>
            <section className="hero-card">
              <div className="hero-copy">
                <span className="hero-kicker"><span>✦</span> การผจญภัยครั้งต่อไป</span>
                <h2>ไอเดียยิ่งใหญ่<br />เริ่มจากชิ้นเล็ก ๆ</h2>
                <p>ต่อภาพให้สมบูรณ์ แล้วมาทดสอบความรู้กัน การค้นพบครั้งใหม่รอคุณอยู่</p>
                <button type="button" className="button button-white" onClick={() => setScreen('subjects')}>เลือกปริศนา <span>→</span></button>
              </div>
              <div className="hero-illustration" aria-hidden="true">
                <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
                <div className="hero-star star-one">✦</div><div className="hero-star star-two">✧</div>
                <div className="hero-puzzle-piece piece-one">🧩</div><div className="hero-puzzle-piece piece-two">🌟</div>
                <div className="hero-book">📖</div><div className="hero-planet">🪐</div>
              </div>
              <div className="hero-dots" aria-hidden="true">• • • •</div>
            </section>
            <section className="stat-row">
              <StatCard icon="🧩" tone="mint" label="ปริศนาที่สำเร็จ" value={completedChallenges.toLocaleString('th-TH')} />
              <StatCard icon="⭐" tone="indigo" label="คะแนนรวมทั้งหมด" value={totalPoints.toLocaleString('th-TH')} unit="คะแนน" />
              <StatCard icon="📈" tone="amber" label="คะแนนเฉลี่ย" value={averageScore.toLocaleString('th-TH')} unit="คะแนน" />
              <StatCard icon="📚" tone="rose" label="วิชาที่เรียนรู้แล้ว" value={new Set(leaderboard.map((entry) => entry.subject)).size.toLocaleString('th-TH')} unit="จาก 6 วิชา" />
            </section>
            <section className="featured-challenge">
              <div className="featured-icon" aria-hidden="true">🪐</div>
              <div className="featured-copy">
                <p className="eyebrow">ภารกิจแนะนำวันนี้</p>
                <h2>ออกสำรวจระบบสุริยะ</h2>
                <p>วิทยาศาสตร์ · ระดับง่าย · ประกอบภาพให้ครบ แล้วตอบคำถามความรู้ 5 ข้อ</p>
              </div>
              <button type="button" className="button button-primary" onClick={startFeaturedChallenge}>เริ่มภารกิจ <span>→</span></button>
            </section>
            <section className="section-heading">
              <div><p className="eyebrow">โลกแห่งการเรียนรู้อันน่าทึ่ง</p><h2>เลือกหมวดวิชาที่สนใจ</h2></div>
              <button type="button" className="text-link" onClick={() => setScreen('subjects')}>ดูหมวดวิชาทั้งหมด <span>→</span></button>
            </section>
            <SubjectGrid onSelect={selectSubject} compact />
            <section className="bottom-promo">
              <div className="promo-icon">💡</div><div><strong>ก้าวเล็ก ๆ นำไปสู่การค้นพบครั้งใหญ่</strong><p>ลองเรียนรู้หมวดวิชาใหม่ แล้วเติมความอยากรู้อยากเห็นให้เต็มที่</p></div><button type="button" className="text-link" onClick={() => setScreen('subjects')}>ไปกันเลย <span>→</span></button>
            </section>
          </div>
        )}

        {screen === 'subjects' && (
          <div className="page-content">
            <PageIntro eyebrow="เลือกเส้นทางการเรียนรู้" title="วันนี้อยากค้นพบเรื่องอะไร?" description="เลือกหมวดวิชาเพื่อเปิดปริศนาที่สร้างมาให้คุณโดยเฉพาะ" back={() => setScreen('home')} />
            <SubjectGrid onSelect={selectSubject} />
          </div>
        )}

        {screen === 'difficulty' && (
          <div className="page-content">
            <PageIntro eyebrow={`${subject.emoji}  ${subject.name}`} title="เลือกระดับความท้าทาย" description="การค้นพบครั้งยิ่งใหญ่เริ่มจากความท้าทายที่เหมาะกับคุณ" back={() => setScreen('subjects')} />
            <div className="difficulty-grid">
              {difficulties.map((item, index) => (
                <button key={item.id} type="button" className={`difficulty-card ${difficulty.id === item.id ? 'is-selected' : ''}`} onClick={() => { setDifficulty(item); setGameDuration(item.duration); }}>
                  <span className={`difficulty-art difficulty-art-${index}`}>{['🧩', '🧠', '🚀', '🏅'][index]}</span>
                  <span className="difficulty-name">{item.name}</span><span className="difficulty-note">{item.note}</span>
                  <span className="difficulty-check">{difficulty.id === item.id ? '✓' : '+'}</span>
                </button>
              ))}
            </div>
            <div className="settings-card">
              <div className="settings-icon">⏱️</div>
              <div className="settings-copy"><strong>ตั้งเวลานับถอยหลัง</strong><span>เพิ่มความตื่นเต้นด้วยการจำกัดเวลาในการเล่น</span></div>
              <div className="duration-options" role="group" aria-label="ระยะเวลานับถอยหลัง">
                {[120, 180, 300, 480].map((seconds) => (
                  <button type="button" key={seconds} className={gameDuration === seconds ? 'is-active' : ''} onClick={() => setGameDuration(seconds)}>{seconds / 60} นาที</button>
                ))}
              </div>
            </div>
            <div className="page-action-row"><span>เลือกระดับ: <strong>{difficulty.name} · {difficulty.pieces} ชิ้น</strong></span><button type="button" className="button button-primary" onClick={() => setScreen('instructions')}>เลือกรูปแบบการเล่น <span>→</span></button></div>
          </div>
        )}

        {screen === 'instructions' && (
          <div className="page-content instructions-page">
            <PageIntro eyebrow="เตรียมตัวให้พร้อม แล้วมาเรียนรู้กัน" title="อยากเล่นรูปแบบไหน?" description={`${subject.name} · ระดับ${difficulty.name} · มีเวลา ${formatTime(gameDuration)}`} back={() => setScreen('difficulty')} />
            <div className="mode-grid">
              {modes.map((item) => (
                <button type="button" key={item.id} className={`mode-card mode-${item.id} ${mode.id === item.id ? 'is-selected' : ''}`} onClick={() => setMode(item)}>
                  <span className="mode-art">{item.id === '2d' ? <div className="mini-puzzle"><span>✦</span><span>◉</span><span>◆</span><span>☼</span></div> : <div className="mini-orbit"><span>🪐</span><i></i><b></b></div>}</span>
                  <span className="mode-title">{item.name}</span><span className="mode-description">{item.note}{item.id === '3d' ? ' · หมุนและประกอบชิ้นส่วน' : ' · แตะหรือลากเพื่อวาง'}</span>
                  <span className="mode-select">{mode.id === item.id ? 'เลือกแล้ว ✓' : 'เลือกรูปแบบนี้ →'}</span>
                </button>
              ))}
            </div>
            <div className="instructions-strip"><span>💡</span><div><strong>ก่อนเริ่มอีกนิด</strong><p>วางชิ้นส่วนถูกจะได้รับคะแนน และวางถูกต่อเนื่องจะได้คะแนนชุด คำใบ้และการวางผิดจะหักคะแนนเล็กน้อย</p></div></div>
            <div className="page-action-row"><span>พร้อมเมื่อไรค่อยเริ่มจับเวลา</span><button type="button" className="button button-primary" onClick={startGame}>เริ่มความท้าทาย <span>→</span></button></div>
          </div>
        )}

        {screen === 'game' && (
          <div className="page-content game-page">
            <div className="game-header">
              <div className="game-session-title"><span>{subject.emoji}</span><div><strong>{subject.name}</strong><span>{difficulty.name} · {mode.name}</span></div></div>
              <div className={`timer-card ${timeLeft < 30 ? 'timer-low' : ''}`}><span>เวลาที่เหลือ</span><strong>◷ {formatTime(timeLeft)}</strong></div>
              <div className="score-card"><span>คะแนนของคุณ</span><strong>⭐ {score.toLocaleString('th-TH')}</strong></div>
              <div className="game-controls">
                <button type="button" className="button button-control" onClick={() => setIsPaused((paused) => !paused)} aria-pressed={isPaused}>{isPaused ? '▶ เล่นต่อ' : 'Ⅱ พักเกม'}</button>
                <button type="button" className="button button-control" onClick={restartGame}>↻ เริ่มใหม่</button>
                <button type="button" className="button button-control button-exit" onClick={() => { setIsPaused(false); setScreen('instructions'); }}>ออกจากเกม</button>
              </div>
            </div>
            <div className={`game-stage ${isPaused ? 'is-paused' : ''}`}>
              {mode.id === '2d' ? <Puzzle2D key={`${gameRound}-${subject.id}-${difficulty.id}`} subject={subject} difficulty={difficulty} timeLeft={timeLeft} onScore={changeScore} onComplete={finishPuzzle} /> : <Suspense fallback={<div className="loading-panel">กำลังเตรียมเวิร์กช็อป 3 มิติ…</div>}><Puzzle3D key={`${gameRound}-${subject.id}-${difficulty.id}`} onScore={changeScore} onComplete={finishPuzzle} /></Suspense>}
              {isPaused && (
                <div className="pause-overlay">
                  <section className="pause-card" role="dialog" aria-modal="true" aria-labelledby="pause-title">
                    <span className="pause-icon">Ⅱ</span>
                    <h2 id="pause-title">พักเกมชั่วคราว</h2>
                    <p>ตัวจับเวลาหยุดชั่วคราวแล้ว พร้อมเมื่อไรค่อยกลับมาเล่นต่อ</p>
                    <button type="button" className="button button-primary" onClick={() => setIsPaused(false)}>เล่นต่อ <span>→</span></button>
                    <button type="button" className="button button-control" onClick={restartGame}>เริ่มเกมใหม่</button>
                    <button type="button" className="text-button" onClick={() => { setIsPaused(false); setScreen('instructions'); }}>กลับไปเลือกโหมด</button>
                  </section>
                </div>
              )}
            </div>
          </div>
        )}

        {screen === 'quiz' && <div className="page-content quiz-page"><QuizScreen key={subject.id} subject={subject} onFinish={finishQuiz} /></div>}

        {screen === 'results' && result && (
          <div className="page-content result-page">
            <ResultsScreen playerName={playerName} result={result} onPlayAgain={() => setScreen('subjects')} onLeaderboard={openLeaderboard} onHome={() => setScreen('home')} />
          </div>
        )}

        {screen === 'leaderboard' && (
          <div className="page-content">
            <PageIntro eyebrow="ร่วมยินดีกับทุกความสำเร็จ" title="ตารางคะแนนของนักแก้ปริศนา" description="คะแนนปริศนาที่ดีที่สุดของคุณ ซึ่งบันทึกไว้ในอุปกรณ์นี้" back={() => setScreen('home')} />
            <Leaderboard entries={leaderboard} playerName={playerName} />
          </div>
        )}

        {screen === 'profile' && (
          <div className="page-content">
            <PageIntro eyebrow="พื้นที่การเรียนรู้ของคุณ" title="โปรไฟล์ในแบบของคุณ" description="ดูความก้าวหน้าและตั้งชื่อที่คุณชอบได้ที่นี่" back={() => setScreen('home')} />
            <div className="profile-card">
              <div className="profile-avatar">{playerName.slice(0, 1).toUpperCase()}<span>✦</span></div>
              <p className="eyebrow">ผู้เรียนช่างสงสัย</p>
              <h2>{playerName}</h2>
              <p>ทุกปริศนาคือการผจญภัยครั้งใหม่</p>
              <form className="profile-form" onSubmit={saveName}><label htmlFor="player-name">ชื่อผู้เล่นของคุณ</label><div><input id="player-name" value={nameDraft} maxLength={24} onChange={(event) => setNameDraft(event.target.value)} /><button type="submit" className="button button-primary">{nameSaved ? 'บันทึกแล้ว ✓' : 'บันทึกชื่อ'}</button></div></form>
              <div className="profile-stats"><div><strong>{completedChallenges.toLocaleString('th-TH')}</strong><span>ด่านที่สำเร็จ</span></div><div><strong>{totalPoints.toLocaleString('th-TH')}</strong><span>คะแนนสะสม</span></div><div><strong>{leaderboard.length ? Math.max(...leaderboard.map((entry) => entry.score)).toLocaleString('th-TH') : '0'}</strong><span>คะแนนสูงสุด</span></div><div><strong>{new Set(leaderboard.map((entry) => entry.subject)).size}/6</strong><span>วิชาที่เรียนรู้แล้ว</span></div></div>
            </div>
          </div>
        )}

        <footer className="site-footer"><span>© 2026 Edu Puzzle</span><span>สร้างขึ้นเพื่อผู้ใฝ่รู้ <b>✦</b></span></footer>
      </main>
      <nav className="mobile-nav" aria-label="เมนูนำทางบนโทรศัพท์">{nav.map((item) => <button key={item.id} type="button" className={screen === item.id ? 'is-active' : ''} onClick={item.id === 'leaderboard' ? openLeaderboard : () => setScreen(item.id)}><span>{item.icon}</span>{item.title}</button>)}</nav>
    </div>
  );
}

function screenLabel(screen) {
  return ({ subjects: 'หมวดวิชา', difficulty: 'ระดับความยาก', instructions: 'วิธีเล่น', game: 'ปริศนาของคุณ', quiz: 'ทดสอบความรู้', results: 'ผลการแข่งขัน', leaderboard: 'ตารางคะแนน', profile: 'โปรไฟล์ของฉัน' })[screen] || 'ภาพรวม';
}

function PageIntro({ eyebrow, title, description, back }) {
  return <section className="page-intro"><button type="button" className="back-button intro-back" onClick={back}>← <span>ย้อนกลับ</span></button><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></section>;
}

function StatCard({ icon, tone, label, value, unit }) {
  return (
    <div className="stat-card">
      <span className={`stat-icon ${tone}`}>{icon}</span>
      <div><span>{label}</span><strong className="tabular-nums">{value}</strong></div>
      {unit && <span className="stat-subtitle">{unit}</span>}
    </div>
  );
}

function SubjectGrid({ onSelect, compact = false }) {
  return (
    <div className={`subject-grid ${compact ? 'is-compact' : ''}`}>
      {subjects.map((item, index) => (
        <button type="button" className="subject-card" key={item.id} onClick={() => onSelect(item)} style={{ '--subject-color': item.color, '--subject-tint': item.tint, '--subject-index': index }}>
          <span className="subject-emoji">{item.emoji}</span><span className="subject-card-copy"><strong>{item.name}</strong><small>{item.subtitle}</small></span><span className="subject-arrow">↗</span>
          <span className="subject-sparkle">✦</span>
        </button>
      ))}
    </div>
  );
}

function Leaderboard({ entries, playerName }) {
  const sortedEntries = [...entries].sort((a, b) => b.score - a.score || a.durationSeconds - b.durationSeconds);
  if (!sortedEntries.length) {
    return <div className="empty-leaderboard"><span>🏆</span><h2>คะแนนสูงสุดครั้งแรกของคุณรออยู่!</h2><p>เล่นปริศนาและตอบคำถามให้จบ แล้วชื่อของคุณจะปรากฏที่นี่</p></div>;
  }
  return (
    <div className="leaderboard-card">
      <div className="leaderboard-heading"><span>อันดับ</span><span>ผู้เล่น</span><span>หมวดวิชา</span><span>ด่านที่ผ่าน</span><span>เวลาที่ใช้</span><span>คะแนน</span></div>
      {sortedEntries.map((entry, index) => (
        <div className={`leaderboard-row ${entry.playerName === playerName || (entry.playerName === 'Puzzle Player' && playerName === 'นักแก้ปริศนา') ? 'is-you' : ''}`} key={entry.id || `${entry.playerName}-${index}`}>
          <span className={`rank-badge rank-${index + 1}`}>{index < 3 ? ['🥇', '🥈', '🥉'][index] : `#${index + 1}`}</span>
          <span className="leader-player"><span className="avatar avatar-small">{(entry.playerName === 'Puzzle Player' ? playerName : entry.playerName).slice(0, 1).toUpperCase()}</span><strong>{entry.playerName === 'Puzzle Player' ? playerName : entry.playerName}{(entry.playerName === playerName || (entry.playerName === 'Puzzle Player' && playerName === 'นักแก้ปริศนา')) && <small>คุณ</small>}</strong></span>
          <span>{LEGACY_SUBJECT_NAMES[entry.subject] || entry.subject}</span><span>{entry.completedLevels || 1}</span><span>{formatTime(entry.durationSeconds)}</span><strong>{entry.score.toLocaleString('th-TH')}</strong>
        </div>
      ))}
    </div>
  );
}

export default App;
