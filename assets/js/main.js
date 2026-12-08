(function () {
  const isZh = (document.documentElement.lang || "").toLowerCase().startsWith("zh");

  // 0. Preserve section hash when switching language
  document.querySelectorAll(".lang-switch .lang-opt:not(.active)").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (window.location.hash) {
        e.preventDefault();
        window.location.href = link.getAttribute("href") + window.location.hash;
      }
    });
  });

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

    const STATUS_TEXT = isZh
      ? {
          full_success: "完全成功",
          near_complete: "完成*",
          partial: "部分得分",
          failed: "失败",
        }
      : {
          full_success: "Success",
          near_complete: "Complete*",
          partial: "Partial",
          failed: "Failed",
        };

    const SCENE_ZH = {
      Grid: "网格放置",
      Sorting: "积木分类",
      Toaster: "烤面包机",
      Microwave: "微波炉",
    };

    const CAMERA_ZH = {
      left_rear: "左后视角",
      right_rear: "右后视角",
      wrist: "腕部视角",
    };

    const TASK_TITLE_ZH = {
      "1-1": "网格放置（井字棋盘）",
      "1-2": "颜色与形状联合分类",
      "1-3": "选择性分类（含非目标干扰块）",
      "2-1": "烤面包机完整周期（前紧邻布局）",
      "2-2": "烤面包机双片取出与重装（后紧邻布局）",
      "2-3": "烤面包机限定来源装入并启动（分离布局）",
      "3-1": "微波炉三阶段完整加热周期（标准条件）",
      "3-2": "微波炉三阶段加热周期（视觉背景泛化）",
      "3-3": "微波炉开门初始态两阶段任务（白色托盘）",
    };

    let selectedTask = "3-1"; // Engaging multi-stage microwave cycle by default
    let playbackRate = 1.0;

    function sceneLabel(scene) {
      return isZh ? SCENE_ZH[scene] || scene : scene;
    }

    function renderPills() {
      const items = [
        ...DATA.tasks.map((t) => ({ id: t.id, label: `${t.id} ${sceneLabel(t.scene)}` })),
        { id: "ALL", label: isZh ? "全部 9 个任务" : "All 9 Tasks" },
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
          ? sampleVideo.instructions
              .map((s, i) => {
                if (sampleVideo.instructions.length > 1) {
                  return isZh
                    ? `<strong>阶段 ${i + 1} 指令：</strong>${s}`
                    : `<strong>Stage ${i + 1}:</strong> ${s}`;
                }
                return isZh
                  ? `<strong>任务指令：</strong>${s}`
                  : `<strong>Instruction:</strong> ${s}`;
              })
              .join(" &nbsp;&middot;&nbsp; ")
          : "";

      const cardsHtml = DATA.models
        .map((m) => {
          const v = byKey[task.id + "|" + m.id];
          if (!v) return "";
          const badgeLabel = `${STATUS_TEXT[v.status] || v.status} (${v.trial_score.toFixed(2)})`;
          const scoreLbl = isZh ? "三轮总分" : "3-Round Score";
          const stageLbl = isZh ? "阶段推进 &middot; 实机耗时" : "Stages &middot; Real Time";
          const violLbl = isZh ? "规则违规" : "Rule Violations";
          return `
            <div class="v-card">
              <div class="v-card-head">
                <span class="v-model">${m.display_name}</span>
                <span class="v-badge ${v.status}">${badgeLabel}</span>
              </div>
              <video controls muted playsinline preload="metadata" src="${v.video}"></video>
              <div class="v-card-foot">
                <div class="v-stat"><span>${scoreLbl}</span><strong>${v.table_score_3.toFixed(3)} / 3.0</strong></div>
                <div class="v-stat"><span>${stageLbl}</span><strong>${v.stages_reached}/${v.stages_total} &middot; ${v.duration_1x.toFixed(0)}s</strong></div>
                ${
                  v.violation_count > 0
                    ? `<div class="v-stat"><span>${violLbl}</span><span class="v-warn">${v.violation_count}</span></div>`
                    : `<div class="v-stat"><span>${violLbl}</span><strong>0</strong></div>`
                }
              </div>
            </div>
          `;
        })
        .join("");

      const taskTitle = isZh ? TASK_TITLE_ZH[task.id] || task.title : task.title;
      const taskCode = isZh ? `任务 ${task.id}` : `Task ${task.id}`;
      const metaHtml = isZh
        ? `场景：${sceneLabel(task.scene)} &middot; ${task.stages_count} 阶段 &middot; 视角：${CAMERA_ZH[task.camera] || task.camera} &middot; 4&times; 网页倍速`
        : `Scene: ${task.scene} &middot; ${task.stages_count} ${task.stages_count > 1 ? "Stages" : "Stage"} &middot; View: ${task.camera.replace("_", "-")} &middot; 4&times; Web Speed`;

      return `
        <div class="task-block" style="margin-bottom:22px">
          <div class="task-banner">
            <div class="task-banner-title">
              <span class="task-code">${taskCode}</span>${taskTitle}
            </div>
            <div class="task-banner-meta">${metaHtml}</div>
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
        copyBtn.textContent = isZh ? "已复制！" : "Copied!";
        setTimeout(() => (copyBtn.textContent = orig), 1600);
      });
    });
  }
})();
