function getZoom() {
  return localStorage.getItem("zoom") || "1080";
}

function setZoom(value) {
  localStorage.setItem("zoom", value);
  applyZoom();
}

// 1080p = %100
function applyZoom() {
  document.documentElement.style.zoom = Number(getZoom()) / 1080;
}

applyZoom();
