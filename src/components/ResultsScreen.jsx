export default function ResultsScreen({ playerName, result, onPlayAgain, onLeaderboard, onHome }) {
  const percentage = Math.min(100, Math.round((result.quizScore / 500) * 100));
  const correctAnswers = result.correctAnswers ?? Math.round(result.quizScore / 100);
  const incorrectAnswers = result.incorrectAnswers ?? 5 - correctAnswers;
  const puzzleCompletion = result.puzzleCompletionPercentage ?? 100;
  const title = result.quizScore >= 400 ? 'ยอดเยี่ยมมาก!' : result.quizScore >= 200 ? 'ต่อปริศนาเก่งมาก!' : 'คุณทำสำเร็จแล้ว!';
  const rank = result.quizScore >= 400 ? 'ระดับเหรียญทอง' : result.quizScore >= 200 ? 'ระดับเหรียญเงิน' : 'ระดับเหรียญทองแดง';
  const completionTime = `${Math.floor(result.durationSeconds / 60).toString().padStart(2, '0')}:${(result.durationSeconds % 60).toString().padStart(2, '0')}`;
  return (
    <section className="results-card">
      <div className="results-confetti" aria-hidden="true">✦　✧　　 ✦　　✧</div>
      <div className="results-trophy">🏆</div>
      <p className="eyebrow">จบภารกิจแล้ว</p>
      <h1>{title}</h1>
      <p className="results-subtitle">{playerName} ความอยากรู้อยากเห็นพาคุณมาได้ไกลมาก!</p>
      <span className="rank-pill">{rank}</span>
      <div className="results-score">
        <span>คะแนนรวมของคุณ</span>
        <strong>{result.totalScore.toLocaleString('th-TH')}</strong>
        <small>คะแนน</small>
      </div>
      <div className="performance-summary">
        <div><strong>สรุปผลการเรียนรู้</strong><span>ตอบถูก {correctAnswers} จาก 5 ข้อ · ความถูกต้อง {percentage}%</span></div>
        <div className="performance-track" role="progressbar" aria-label="ความถูกต้องของคำตอบ" aria-valuenow={percentage} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${percentage}%` }} /></div>
      </div>
      <div className="results-breakdown">
        <div><span className="breakdown-icon">✅</span><span>คำตอบถูก</span><strong>{correctAnswers} ข้อ</strong></div>
        <div><span className="breakdown-icon">↗</span><span>คำตอบไม่ถูก</span><strong>{incorrectAnswers} ข้อ</strong></div>
        <div><span className="breakdown-icon">🧩</span><span>ปริศนาที่สำเร็จ</span><strong>{puzzleCompletion}%</strong></div>
        <div><span className="breakdown-icon">⏱️</span><span>เวลาที่ใช้</span><strong>{completionTime}</strong></div>
        <div><span className="breakdown-icon">⭐</span><span>คะแนนจากปริศนา</span><strong>{result.puzzleScore.toLocaleString('th-TH')}</strong></div>
        <div><span className="breakdown-icon">🎁</span><span>คะแนนโบนัส</span><strong>{(result.quizScore + result.timeBonus).toLocaleString('th-TH')}</strong></div>
      </div>
      <div className="result-actions">
        <button type="button" className="button button-primary" onClick={onPlayAgain}>เล่นอีกครั้ง <span>→</span></button>
        <button type="button" className="button button-light" onClick={onLeaderboard}>ดูตารางคะแนน</button>
        <button type="button" className="text-button" onClick={onHome}>กลับหน้าหลัก</button>
      </div>
    </section>
  );
}
