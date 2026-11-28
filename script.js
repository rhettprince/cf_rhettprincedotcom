// Keep the accessible timestamp current on both pages.
(function () {
  const timestamp = document.getElementById("timestamp");
  if (!timestamp) return;

  function updateTimestamp() {
    const now = new Date();
    timestamp.textContent = "Current time: " + now.toLocaleString(undefined, {
      year: "numeric", month: "long", day: "numeric",
      hour: "numeric", minute: "2-digit", second: "2-digit"
    });
  }

  updateTimestamp();
  window.setInterval(updateTimestamp, 1000);
})();
