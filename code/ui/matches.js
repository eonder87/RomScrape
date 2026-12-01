let matchedRoms = new Set();

function updateMatches(games) {
  matchedRoms = new Set(games.flatMap(game => (game.Roms || []).flat()));
}

function isMatched(group) {
  return group.every(name => matchedRoms.has(name));
}
