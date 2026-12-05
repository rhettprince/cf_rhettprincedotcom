// Keep the accessible timestamp current on both pages.
(function () {
  const timestamp = document.getElementById("timestamp");
  if (!timestamp) return;

  function updateTimestamp() {
    const now = new Date();
    const timePart = now.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit"
    });
    const datePart = now.toLocaleDateString(undefined, {
      month: "long",
      day: "numeric",
      year: "numeric"
    });

    timestamp.textContent = "Current time: " + timePart + " " + datePart;
  }

  updateTimestamp();
  window.setInterval(updateTimestamp, 1000);
})();
