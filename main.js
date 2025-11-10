async function loadTasks() {
  try {
    const response = await fetch("tasks.json");
    const tasks = await response.json();
    const container = document.getElementById("tasks-container");
    container.innerHTML = "";

    tasks.forEach((task) => {
      const imagesHTML =
        task.images && task.images.length
          ? `<div class="task-images">
              ${task.images
                .map((img) => `<img src="${img}" alt="صورة توضيحية">`)
                .join("")}
            </div>`
          : "";
      const linksHTML =
        task.links && task.links.length
          ? `<div class="task-links">
        ${task.links
          .map(
            (link) =>
              `<a href="${link}" target="_blank" class="task-link">🔗</a>`
          )
          .join("")}
        </div>`
          : "";

      container.innerHTML += `
                <div class="task">
                    <div class="task-title" onclick="toggleTask(this)">
                        ${task.title}
                    </div>
                    <div class="task-desc">
                        <p>${task.description}</p>
                        <div class="task-extra">
                          ${imagesHTML}
                          ${linksHTML}
                        </div>
                    </div>
                </div>
            `;
    });
  } catch (err) {
    console.error("خطأ في تحميل ملف JSON:", err);
  }
}

function toggleTask(element) {
  const desc = element.nextElementSibling;
  desc.style.display =
    desc.style.display === "none" || desc.style.display === ""
      ? "block"
      : "none";
}

loadTasks();
