let cppByRom = new Map();

// mame.json okunamazsa ROM'lar cpp'siz gösterilir
const cppReady = api.listCpp().then(
  map => { cppByRom = map; },
  error => console.error(error)
);

function getCpp(name) {
  return cppByRom.get(name) || "";
}
