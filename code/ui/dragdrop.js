let draggedGroup = null;

function makeDraggable(element, group) {
  element.draggable = true;
  element.addEventListener("dragstart", event => {
    draggedGroup = group;
    event.dataTransfer.effectAllowed = "copy";
    event.dataTransfer.setData("text/plain", group.join("\n"));
  });
  element.addEventListener("dragend", () => {
    draggedGroup = null;
    document.querySelector(".dropping")?.classList.remove("dropping");
  });
}

function makeDropTarget(element, canDrop, onDrop) {
  element.addEventListener("dragover", event => {
    if (!draggedGroup || !canDrop()) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    element.classList.add("dropping");
  });
  element.addEventListener("dragleave", event => {
    if (!element.contains(event.relatedTarget)) element.classList.remove("dropping");
  });
  element.addEventListener("drop", event => {
    if (!draggedGroup || !canDrop()) return;
    event.preventDefault();
    element.classList.remove("dropping");
    onDrop(draggedGroup);
  });
}
