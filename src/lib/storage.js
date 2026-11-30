const PLAYER_KEY = 'edu-puzzle-player';
const LEADERBOARD_KEY = 'edu-puzzle-leaderboard';
const DEFAULT_PLAYER_NAME = 'นักแก้ปริศนา';

let remoteRepository = null;

export function configureFirebaseRepository(repository) {
  remoteRepository = repository;
}

export async function getPlayerName() {
  if (remoteRepository?.getPlayerName) return remoteRepository.getPlayerName();
  const savedName = localStorage.getItem(PLAYER_KEY);
  if (!savedName || savedName === 'Puzzle Player') {
    localStorage.setItem(PLAYER_KEY, DEFAULT_PLAYER_NAME);
    return DEFAULT_PLAYER_NAME;
  }
  return savedName;
}

export async function savePlayerName(name) {
  const cleanName = name.trim().slice(0, 24) || DEFAULT_PLAYER_NAME;
  if (remoteRepository?.savePlayerName) return remoteRepository.savePlayerName(cleanName);
  localStorage.setItem(PLAYER_KEY, cleanName);
  return cleanName;
}

export async function getLeaderboard() {
  if (remoteRepository?.getLeaderboard) return remoteRepository.getLeaderboard();
  try {
    return JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || '[]');
  } catch (error) {
    console.error('Could not read the saved leaderboard.', error);
    return [];
  }
}

export async function saveLeaderboardResult(result) {
  if (remoteRepository?.saveLeaderboardResult) return remoteRepository.saveLeaderboardResult(result);
  const entries = await getLeaderboard();
  entries.push({ ...result, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}` });
  entries.sort((a, b) => b.score - a.score || a.durationSeconds - b.durationSeconds);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries.slice(0, 100)));
  return entries;
}
