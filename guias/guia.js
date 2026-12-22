document.querySelectorAll(".g-item").forEach((item) => {
  const trigger = item.querySelector(".g-trigger");
  if (!trigger) return;
  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".g-item.open").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".g-trigger").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});
