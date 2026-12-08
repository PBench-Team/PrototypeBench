(function () {
  // 1. Generic tab switcher
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const buttons = group.querySelectorAll(".tab-btn");
    const container = group.parentElement;
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        container.querySelectorAll(":scope > .tab-panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === target);
        });
      });
    });
  });

  // 2. Real-World Rollout Video Gallery
  const DATA = window.PBENCH_ROLLOUTS;
  if (DATA) {
    const taskPillsEl = document.getElementById("taskPills");
    const galleryBodyEl = document.getElementById("galleryBody");
    const rateSelect = document.getElementById("rateSelect");
    const playAllBtn = document.getElementById("playVisibleBtn");
    const pauseAllBtn = document.getElementById("pauseVisibleBtn");

    const byKey = {};
    DATA.videos.forEach((v) => {
      byKey[v.task_id + "|" + v.model_id] = v;
    });

    const STATUS_TEXT = {
      full_success: "Success",
      near_complete: "Complete*",
      partial: "Partial",
      failed: "Failed",
    };

    let selectedTask = "3-1"; // Engaging multi-stage microwave cycle by default
    let playbackRate = 1.0;

    function renderPills() {
      const items = [
        ...DATA.tasks.map((t) => ({ id: t.id, label: `${t.id} ${t.scene}` })),
        { id: "ALL", label: "All 9 Tasks" },
      ];
      taskPillsEl.innerHTML = items
        .map(
          (item) =>
            `<button class="task-pill ${item.id === selectedTask ? "active" : ""}" data-task="${item.id}">${item.label}</button>`
        )
        .join("");

      taskPillsEl.querySelectorAll(".task-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedTask = btn.dataset.task;
          renderPills();
          renderGallery();
        });
      });
    }

    function renderTaskBlock(task) {
      const sampleVideo = byKey[task.id + "|" + DATA.models[0].id];
      const instrText =
        sampleVideo && sampleVideo.instructions && sampleVideo.instructions.length
          ? sampleVideo.instructions.map((s, i) =>
              sampleVideo.instructions.length > 1 ? `<strong>Stage ${i + 1}:</strong> ${s}` : `<strong>Instruction:</strong> ${s}`
            ).join(" &nbsp;&middot;&nbsp; ")
          : "";

      const cardsHtml = DATA.models
        .map((m) => {
          const v = byKey[task.id + "|" + m.id];
          if (!v) return "";
          const badgeLabel = `${STATUS_TEXT[v.status] || v.status} (${v.trial_score.toFixed(2)})`;
          return `
            <div class="v-card">
              <div class="v-card-head">
                <span class="v-model">${m.display_name}</span>
                <span class="v-badge ${v.status}">${badgeLabel}</span>
              </div>
              <video controls muted playsinline preload="metadata" src="${v.video}"></video>
              <div class="v-card-foot">
                <div class="v-stat"><span>3-Round Score</span><strong>${v.table_score_3.toFixed(3)} / 3.0</strong></div>
                <div class="v-stat"><span>Stages &middot; Real Time</span><strong>${v.stages_reached}/${v.stages_total} &middot; ${v.duration_1x.toFixed(0)}s</strong></div>
                ${
                  v.violation_count > 0
                    ? `<div class="v-stat"><span>Rule Violations</span><span class="v-warn">${v.violation_count}</span></div>`
                    : `<div class="v-stat"><span>Rule Violations</span><strong>0</strong></div>`
                }
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="task-block" style="margin-bottom:22px">
          <div class="task-banner">
            <div class="task-banner-title">
              <span class="task-code">Task ${task.id}</span>${task.title}
            </div>
            <div class="task-banner-meta">
              Scene: ${task.scene} &middot; ${task.stages_count} ${task.stages_count > 1 ? "Stages" : "Stage"} &middot; View: ${task.camera.replace("_", "-")} &middot; 4&times; Web Speed
            </div>
            ${instrText ? `<div class="task-instruction">${instrText}</div>` : ""}
          </div>
          <div class="video-grid">${cardsHtml}</div>
        </div>
      `;
    }

    function applyPlaybackRate() {
      galleryBodyEl.querySelectorAll("video").forEach((vid) => {
        vid.playbackRate = playbackRate;
      });
    }

    function renderGallery() {
      const tasks =
        selectedTask === "ALL"
          ? DATA.tasks
          : DATA.tasks.filter((t) => t.id === selectedTask);
      galleryBodyEl.innerHTML = tasks.map(renderTaskBlock).join("");
      applyPlaybackRate();
    }

    rateSelect.addEventListener("change", (e) => {
      playbackRate = parseFloat(e.target.value);
      applyPlaybackRate();
    });

    playAllBtn.addEventListener("click", () => {
      galleryBodyEl.querySelectorAll("video").forEach((vid) => {
        vid.playbackRate = playbackRate;
        vid.play().catch(() => {});
      });
    });

    pauseAllBtn.addEventListener("click", () => {
      galleryBodyEl.querySelectorAll("video").forEach((vid) => vid.pause());
    });

    renderPills();
    renderGallery();
  }

  // 3. Copy BibTeX
  const copyBtn = document.getElementById("copyBibBtn");
  const bibText = document.getElementById("bibtexCode");
  if (copyBtn && bibText) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(bibText.innerText.trim()).then(() => {
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => (copyBtn.textContent = orig), 1600);
      });
    });
  }
})();
