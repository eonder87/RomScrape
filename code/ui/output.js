// Eski kayıtta ROM düz metindir, değerleri ayrı RomStats alanındadır
function readRom(rom, entry) {
  return typeof rom === "string" ? { Name: rom, ...entry.RomStats?.[rom] } : rom;
}

// Kayıttaki değerleri oyunlara işler, listede karşılığı olmayan kayıtları döndürür
function applyOutput(games, entries) {
  const byId = new Map(games.map(game => [game.DatabaseID, game]));
  return entries.filter(entry => {
    const game = byId.get(entry.DatabaseID);
    if (!game) return true;
    game.Locked = Boolean(entry.Locked);
    const groups = entry.Roms.map(group => group.map(rom => readRom(rom, entry)));
    game.Roms = groups.map(group => group.map(rom => rom.Name));
    game.RomStats = new Map(groups.flat().map(rom => [rom.Name, { Stat: rom.Stat ?? null, Superstat: rom.Superstat ?? null }]));
    return false;
  });
}

// CHD'lerin Stat / Superstat değeri yoktur
function createRomOutput(game, name) {
  if (isChd(name)) return { Name: name };
  const stat = game.RomStats?.get(name);
  return { Name: name, Stat: stat?.Stat ?? null, Superstat: stat?.Superstat ?? null };
}

function createOutput(games) {
  return games
    .filter(game => game.Roms?.length || game.Locked)
    .map(game => ({
      DatabaseID: game.DatabaseID,
      Name: game.Name,
      Locked: Boolean(game.Locked),
      Roms: (game.Roms || []).map(group => group.map(name => createRomOutput(game, name)))
    }));
}
