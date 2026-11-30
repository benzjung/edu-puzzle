import { useMemo, useRef, useState } from 'react';
import { getSubjectArtwork } from '../data/gameData.js';

function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

export default function Puzzle2D({ subject, difficulty, timeLeft, onScore, onComplete }) {
  const pieces = useMemo(() => shuffled(Array.from({ length: difficulty.pieces }, (_, index) => index)), [difficulty]);
  const artwork = useMemo(() => getSubjectArtwork(subject), [subject]);
  const suppressClick = useRef(false);
  const [placed, setPlaced] = useState({});
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [draggedPiece, setDraggedPiece] = useState(null);
  const [dragPosition, setDragPosition] = useState(null);
  const [hintCell, setHintCell] = useState(null);
  const [moves, setMoves] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hints, setHints] = useState(0);
  const [wrong, setWrong] = useState(0);
  const remaining = pieces.filter((piece) => !Object.values(placed).includes(piece));
  const completionSent = Object.keys(placed).length === difficulty.pieces;

  function placePiece(cellIndex, pieceIndex) {
    if (completionSent || placed[cellIndex] !== undefined || pieceIndex === null) return;
    setMoves((count) => count + 1);
    setSelectedPiece(null);
    setDraggedPiece(null);
    if (cellIndex === pieceIndex) {
      const nextCombo = combo + 1;
      const nextPlaced = { ...placed, [cellIndex]: pieceIndex };
      setPlaced(nextPlaced);
      setCombo(nextCombo);
      const nextScore = Math.max(0, 100 + (nextCombo > 1 ? (nextCombo - 1) * 15 : 0));
      onScore((score) => score + nextScore);
      if (Object.keys(nextPlaced).length === difficulty.pieces) {
        onComplete({ scoreDelta: nextScore, moves: moves + 1, hints, wrong });
      }
    } else {
      setCombo(0);
      setWrong((count) => count + 1);
      onScore((score) => Math.max(0, score - 10));
    }
  }

  function giveHint() {
    const nextCell = pieces.find((piece) => !Object.values(placed).includes(piece));
    if (nextCell === undefined) return;
    setHints((count) => count + 1);
    setHintCell(nextCell);
    setSelectedPiece(nextCell);
    onScore((score) => Math.max(0, score - 50));
    window.setTimeout(() => setHintCell((current) => current === nextCell ? null : current), 2600);
  }

  function finishPointerDrag(event) {
    if (draggedPiece === null) return;
    const targetCell = document.elementFromPoint(event.clientX, event.clientY)?.closest('.puzzle-cell');
    if (targetCell) {
      suppressClick.current = true;
      placePiece(Number(targetCell.dataset.cellIndex), draggedPiece);
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }
    setDraggedPiece(null);
    setDragPosition(null);
  }

  return (
    <div className="puzzle-layout">
      <div className="puzzle-board-column">
        <div className="puzzle-board-heading">
          <div>
            <p className="eyebrow">ปริศนาของคุณ</p>
            <h2>{subject.name}: {difficulty.name}</h2>
          </div>
          <span className="progress-pill">วางแล้ว {Object.keys(placed).length} / {difficulty.pieces} ชิ้น</span>
        </div>
        <div className="puzzle-board" style={{ '--columns': difficulty.rows, '--artwork': `url("${artwork}")` }}>
          {Array.from({ length: difficulty.pieces }, (_, cellIndex) => {
            const tile = placed[cellIndex];
            const row = Math.floor(cellIndex / difficulty.rows);
            const column = cellIndex % difficulty.rows;
            return (
              <button
                key={cellIndex}
                type="button"
                data-cell-index={cellIndex}
                className={`puzzle-cell ${tile !== undefined ? 'is-placed' : ''} ${hintCell === cellIndex ? 'is-hinted' : ''}`}
                style={tile !== undefined ? {
                  backgroundPosition: `${difficulty.rows === 1 ? 0 : (column / (difficulty.rows - 1)) * 100}% ${difficulty.rows === 1 ? 0 : (row / (difficulty.rows - 1)) * 100}%`,
                } : undefined}
                aria-label={`ช่องปริศนาที่ ${cellIndex + 1}${tile !== undefined ? ' วางแล้ว' : ''}`}
                onClick={() => placePiece(cellIndex, selectedPiece)}
              >
                {tile === undefined && <span>{cellIndex + 1}</span>}
              </button>
            );
          })}
        </div>
        <p className="board-caption">แตะชิ้นส่วนแล้วแตะช่องที่ตรงกัน หรือจะลากไปวางก็ได้</p>
      </div>
      <aside className="piece-tray-card">
        <div className="tray-heading">
          <div>
            <p className="eyebrow">ถาดชิ้นส่วน</p>
            <h3>เหลืออีก {remaining.length} ชิ้น</h3>
          </div>
          <button type="button" className="icon-button hint-button" onClick={giveHint} disabled={!remaining.length} aria-label="ขอคำใบ้" title="คำใบ้ · หัก 50 คะแนน">✨</button>
        </div>
        <div className="piece-tray" style={{ '--columns': difficulty.rows }}>
          {remaining.map((piece) => {
            const row = Math.floor(piece / difficulty.rows);
            const column = piece % difficulty.rows;
            return (
              <button
                key={piece}
                type="button"
                className={`tray-piece ${selectedPiece === piece ? 'is-selected' : ''}`}
                aria-label={`ชิ้นส่วนที่ ${piece + 1}`}
                onClick={() => {
                  if (suppressClick.current) {
                    suppressClick.current = false;
                    return;
                  }
                  setSelectedPiece((current) => current === piece ? null : piece);
                }}
                onPointerDown={(event) => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setDraggedPiece(piece);
                  setDragPosition({ x: event.clientX, y: event.clientY });
                }}
                onPointerMove={(event) => {
                  if (draggedPiece === piece) setDragPosition({ x: event.clientX, y: event.clientY });
                }}
                onPointerUp={finishPointerDrag}
                onPointerCancel={() => {
                  setDraggedPiece(null);
                  setDragPosition(null);
                }}
                style={{
                  backgroundImage: `url("${artwork}")`,
                  backgroundSize: `${difficulty.rows * 100}% ${difficulty.rows * 100}%`,
                  backgroundPosition: `${difficulty.rows === 1 ? 0 : (column / (difficulty.rows - 1)) * 100}% ${difficulty.rows === 1 ? 0 : (row / (difficulty.rows - 1)) * 100}%`,
                  opacity: draggedPiece === piece ? 0.5 : 1,
                }}
              />
            );
          })}
        </div>
        <div className="tray-footer">
          <span>✨ ใช้คำใบ้หัก 50 คะแนน</span>
          <span className="live-timer">{`${Math.floor(timeLeft / 60).toString().padStart(2, '0')}:${(timeLeft % 60).toString().padStart(2, '0')}`}</span>
        </div>
      </aside>
      {draggedPiece !== null && dragPosition && (
        <div
          className="drag-preview"
          aria-hidden="true"
          style={{
            left: dragPosition.x,
            top: dragPosition.y,
            backgroundImage: `url("${artwork}")`,
            backgroundSize: `${difficulty.rows * 100}% ${difficulty.rows * 100}%`,
            backgroundPosition: `${difficulty.rows === 1 ? 0 : (draggedPiece % difficulty.rows / (difficulty.rows - 1)) * 100}% ${difficulty.rows === 1 ? 0 : (Math.floor(draggedPiece / difficulty.rows) / (difficulty.rows - 1)) * 100}%`,
          }}
        />
      )}
    </div>
  );
}
