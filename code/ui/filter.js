function filterRomGroups(groups, text) {
  const search = text.trim().toLowerCase();
  return groups.filter(group => group.some(name =>
    name.toLowerCase().includes(search) || getCpp(name).toLowerCase().includes(search)));
}

function filterGames(games, text) {
  const search = text.trim().toLowerCase();
  return games.filter(game =>
    [game.Name, ...game.AlternateName, ...(game.Roms || []).flat().map(getCpp)]
      .some(value => value.toLowerCase().includes(search)));
}
