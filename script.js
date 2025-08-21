async function loadData(period = "weekly") {
  try {
    const response = await fetch("data.json");
    const data = await response.json();

    const dashboard = document.querySelector(".dashboard");
    dashboard.innerHTML = "";

    data.forEach(activity => {
      const { title, timeframes } = activity;
      const current = timeframes[period].current;
      const previous = timeframes[period].previous;

      const card = document.createElement("div");
      card.classList.add("card", title.toLowerCase().replace(" ", "-"));

      card.innerHTML = `
        <div class="card-content">
          <h2>
            ${title}
            <img src="images/icon-ellipsis.svg" alt="menu">
          </h2>
          <p class="hours">${current}hrs</p>
          <p class="previous">Last ${period} - ${previous}hrs</p>
        </div>
      `;

      dashboard.appendChild(card);
    });
  } catch (err) {
    console.error("Error cargando data.json", err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadData("weekly");

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const period = btn.dataset.period;
      loadData(period);
    });
  });
});

