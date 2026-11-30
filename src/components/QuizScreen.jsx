import { useState } from 'react';

export default function QuizScreen({ subject, onFinish }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answerIndex, setAnswerIndex] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const question = subject.questions[questionIndex];
  const isCorrect = answerIndex === question.answer;
  const isLast = questionIndex === subject.questions.length - 1;

  function chooseAnswer(index) {
    if (answerIndex !== null) return;
    setAnswerIndex(index);
    if (index === question.answer) setCorrectCount((count) => count + 1);
    else setIncorrectCount((count) => count + 1);
  }

  function continueQuiz() {
    if (isLast) {
      onFinish({
        quizScore: correctCount * 100,
        correctAnswers: correctCount,
        incorrectAnswers: incorrectCount,
      });
      return;
    }
    setQuestionIndex((index) => index + 1);
    setAnswerIndex(null);
  }

  return (
    <section className="quiz-card">
      <div className="quiz-intro">
        <div className="quiz-icon">{subject.emoji}</div>
        <div>
          <p className="eyebrow">เพิ่มพูนความรู้</p>
          <h1>ทดสอบความรู้แบบรวดเร็ว</h1>
          <p>ตอบคำถาม{subject.name} 5 ข้อ ตอบถูกเพื่อรับคะแนนพิเศษ</p>
        </div>
      </div>
      <div className="quiz-progress-row">
        <span>คำถามข้อที่ {questionIndex + 1} <span className="muted">/ {subject.questions.length}</span></span>
        <span className="quiz-points">⭐ {correctCount * 100} คะแนน</span>
      </div>
      <div className="quiz-progress-track"><span style={{ width: `${((questionIndex + 1) / subject.questions.length) * 100}%` }} /></div>
      <h2 className="quiz-question">{question.question}</h2>
      <div className="answer-list">
        {question.choices.map((choice, index) => {
          const chosen = answerIndex === index;
          const answerClass = answerIndex === null ? '' : index === question.answer ? 'is-answer-correct' : chosen ? 'is-answer-wrong' : 'is-answer-muted';
          return (
            <button key={choice} type="button" className={`answer-option ${answerClass}`} onClick={() => chooseAnswer(index)} disabled={answerIndex !== null} aria-pressed={chosen}>
              <span className="answer-letter">{['ก', 'ข', 'ค', 'ง'][index]}</span>{choice}
              {answerIndex !== null && index === question.answer && <span className="answer-check">✓</span>}
              {chosen && !isCorrect && <span className="answer-check">×</span>}
            </button>
          );
        })}
      </div>
      {answerIndex !== null && (
        <div className={`explanation ${isCorrect ? 'is-correct' : 'is-incorrect'}`}>
          <strong>{isCorrect ? 'ตอบถูกต้อง! +100 คะแนน' : 'คำตอบยังไม่ถูก มาดูคำอธิบายกัน:'}</strong>
          <p>{question.explanation}</p>
        </div>
      )}
      <div className="quiz-footer">
        <span>ตอบถูกแล้ว {correctCount} ข้อ</span>
        <button type="button" className="button button-primary" disabled={answerIndex === null} onClick={continueQuiz}>
          {isLast ? 'ดูผลคะแนน' : 'คำถามถัดไป'} <span>→</span>
        </button>
      </div>
    </section>
  );
}
