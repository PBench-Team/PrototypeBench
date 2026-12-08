window.PBENCH_ROLLOUTS = {
  "models": [
    {
      "id": "xiaomi-robotics-0",
      "display_name": "Xiaomi-Robotics-0",
      "short_name": "XR0",
      "total_score": 17.4,
      "normalized_pct": 64.44
    },
    {
      "id": "pi0.5",
      "display_name": "π₀.₅",
      "short_name": "pi0.5",
      "total_score": 14.65,
      "normalized_pct": 54.26
    },
    {
      "id": "pi0",
      "display_name": "π₀",
      "short_name": "pi0",
      "total_score": 11.6,
      "normalized_pct": 42.96
    },
    {
      "id": "lingbot-vla-v2",
      "display_name": "LingBot-VLA-v2",
      "short_name": "LingBot-v2",
      "total_score": 9.5,
      "normalized_pct": 35.19
    },
    {
      "id": "lingbot-vla",
      "display_name": "LingBot-VLA",
      "short_name": "LingBot",
      "total_score": 5.375,
      "normalized_pct": 19.91
    }
  ],
  "tasks": [
    {
      "id": "1-1",
      "scene": "Grid",
      "title": "Grid Placement (Tic-Tac-Toe)",
      "camera": "right_rear",
      "stages_count": 1,
      "stage_labels": [
        "Task 1-1: Grid Placement"
      ],
      "scores": {
        "xiaomi-robotics-0": 2.5,
        "pi0.5": 2.0,
        "pi0": 1.5,
        "lingbot-vla-v2": 1.5,
        "lingbot-vla": 1.5
      }
    },
    {
      "id": "1-2",
      "scene": "Sorting",
      "title": "Color & Shape Sorting",
      "camera": "right_rear",
      "stages_count": 1,
      "stage_labels": [
        "Task 1-2: Color & Shape Sorting"
      ],
      "scores": {
        "xiaomi-robotics-0": 2.25,
        "pi0.5": 3.0,
        "pi0": 2.75,
        "lingbot-vla-v2": 2.75,
        "lingbot-vla": 1.0
      }
    },
    {
      "id": "1-3",
      "scene": "Sorting",
      "title": "Selective Sorting (Distractor)",
      "camera": "right_rear",
      "stages_count": 1,
      "stage_labels": [
        "Task 1-3: Selective Sorting"
      ],
      "scores": {
        "xiaomi-robotics-0": 1.8,
        "pi0.5": 1.65,
        "pi0": 1.35,
        "lingbot-vla-v2": 1.9,
        "lingbot-vla": 0.75
      }
    },
    {
      "id": "2-1",
      "scene": "Toaster",
      "title": "Toaster Cycle (Contiguous-Front)",
      "camera": "right_rear",
      "stages_count": 2,
      "stage_labels": [
        "Stage 1/2: Insert Bread, Lever Down & Start",
        "Stage 2/2: Stop, Lift Lever & Retrieve Bread"
      ],
      "scores": {
        "xiaomi-robotics-0": 2.625,
        "pi0.5": 2.375,
        "pi0": 1.75,
        "lingbot-vla-v2": 0.875,
        "lingbot-vla": 0.875
      }
    },
    {
      "id": "2-2",
      "scene": "Toaster",
      "title": "Toaster Unload & Reload (Contiguous-Rear)",
      "camera": "left_rear",
      "stages_count": 2,
      "stage_labels": [
        "Stage 1/2: Unload Both Bread Slices to Boxes",
        "Stage 2/2: Reload Right Slot, Lever Down & Start"
      ],
      "scores": {
        "xiaomi-robotics-0": 1.0,
        "pi0.5": 0.875,
        "pi0": 0.75,
        "lingbot-vla-v2": 0.375,
        "lingbot-vla": 0.25
      }
    },
    {
      "id": "2-3",
      "scene": "Toaster",
      "title": "Toaster Load & Start (Separated)",
      "camera": "left_rear",
      "stages_count": 1,
      "stage_labels": [
        "Task 2-3: Back Box to Left Slot & Start"
      ],
      "scores": {
        "xiaomi-robotics-0": 1.125,
        "pi0.5": 0.25,
        "pi0": 0.5,
        "lingbot-vla-v2": 0.5,
        "lingbot-vla": 0.0
      }
    },
    {
      "id": "3-1",
      "scene": "Microwave",
      "title": "Microwave Full Heating Cycle (Standard)",
      "camera": "left_rear",
      "stages_count": 3,
      "stage_labels": [
        "Stage 1/3: Open Door & Pull Drawer",
        "Stage 2/3: Load Tiramisu, Close & Turn Knob",
        "Stage 3/3: Reset Knob, Open Door & Pull Drawer"
      ],
      "scores": {
        "xiaomi-robotics-0": 3.0,
        "pi0.5": 2.4,
        "pi0": 1.9,
        "lingbot-vla-v2": 1.6,
        "lingbot-vla": 1.0
      }
    },
    {
      "id": "3-2",
      "scene": "Microwave",
      "title": "Microwave Heating Cycle (Visual Generalization)",
      "camera": "left_rear",
      "stages_count": 3,
      "stage_labels": [
        "Stage 1/3: Open Door & Pull Drawer",
        "Stage 2/3: Load Tiramisu, Close & Turn Knob",
        "Stage 3/3: Reset Knob, Open Door & Pull Drawer"
      ],
      "scores": {
        "xiaomi-robotics-0": 1.7,
        "pi0.5": 1.0,
        "pi0": 1.1,
        "lingbot-vla-v2": 0.0,
        "lingbot-vla": 0.0
      }
    },
    {
      "id": "3-3",
      "scene": "Microwave",
      "title": "Microwave Door-Open Start (White Tray)",
      "camera": "left_rear",
      "stages_count": 2,
      "stage_labels": [
        "Stage 1/2: Pull Out Drawer",
        "Stage 2/2: Load Tiramisu, Close & Turn Knob"
      ],
      "scores": {
        "xiaomi-robotics-0": 1.4,
        "pi0.5": 1.1,
        "pi0": 0.0,
        "lingbot-vla-v2": 0.0,
        "lingbot-vla": 0.0
      }
    }
  ],
  "videos": [
    {
      "task_id": "1-1",
      "scene": "Grid",
      "model_id": "xiaomi-robotics-0",
      "table_score_3": 2.5,
      "trial_score": 1.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "full_success",
      "duration_4x": 4.92,
      "duration_1x": 19.69,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-1/xiaomi-robotics-0.mp4",
      "instructions": [
        "Place the black cube in the far center cell."
      ]
    },
    {
      "task_id": "1-1",
      "scene": "Grid",
      "model_id": "pi0.5",
      "table_score_3": 2.0,
      "trial_score": 1.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "full_success",
      "duration_4x": 3.72,
      "duration_1x": 14.89,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-1/pi0.5.mp4",
      "instructions": [
        "Place the black cube in the far center cell."
      ]
    },
    {
      "task_id": "1-1",
      "scene": "Grid",
      "model_id": "pi0",
      "table_score_3": 1.5,
      "trial_score": 0.5,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 6.86,
      "duration_1x": 27.45,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-1/pi0.mp4",
      "instructions": [
        "Place the white cube in the near right cell."
      ]
    },
    {
      "task_id": "1-1",
      "scene": "Grid",
      "model_id": "lingbot-vla-v2",
      "table_score_3": 1.5,
      "trial_score": 1.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "full_success",
      "duration_4x": 5.39,
      "duration_1x": 21.57,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-1/lingbot-vla-v2.mp4",
      "instructions": [
        "Place the black cube in the middle left cell."
      ]
    },
    {
      "task_id": "1-1",
      "scene": "Grid",
      "model_id": "lingbot-vla",
      "table_score_3": 1.5,
      "trial_score": 1.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "full_success",
      "duration_4x": 6.01,
      "duration_1x": 24.05,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-1/lingbot-vla.mp4",
      "instructions": [
        "Place the black cube in the middle left cell."
      ]
    },
    {
      "task_id": "1-2",
      "scene": "Sorting",
      "model_id": "xiaomi-robotics-0",
      "table_score_3": 2.25,
      "trial_score": 1.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "full_success",
      "duration_4x": 12.88,
      "duration_1x": 51.51,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-2/xiaomi-robotics-0.mp4",
      "instructions": [
        "Place red rectangular block and red L-shaped block into the medium red box, and blue rectangular block and green rectangular block into the small yellow box"
      ]
    },
    {
      "task_id": "1-2",
      "scene": "Sorting",
      "model_id": "pi0.5",
      "table_score_3": 3.0,
      "trial_score": 1.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "full_success",
      "duration_4x": 7.54,
      "duration_1x": 30.14,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-2/pi0.5.mp4",
      "instructions": [
        "Place red rectangular block and red L-shaped block into the medium red box, and blue rectangular block and green rectangular block into the small yellow box"
      ]
    },
    {
      "task_id": "1-2",
      "scene": "Sorting",
      "model_id": "pi0",
      "table_score_3": 2.75,
      "trial_score": 1.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "full_success",
      "duration_4x": 19.88,
      "duration_1x": 79.53,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-2/pi0.mp4",
      "instructions": [
        "Place red rectangular block and red L-shaped block into the medium red box, and blue rectangular block and green rectangular block into the small yellow box"
      ]
    },
    {
      "task_id": "1-2",
      "scene": "Sorting",
      "model_id": "lingbot-vla-v2",
      "table_score_3": 2.75,
      "trial_score": 1.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "full_success",
      "duration_4x": 19.3,
      "duration_1x": 77.18,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-2/lingbot-vla-v2.mp4",
      "instructions": [
        "Place red rectangular block and red L-shaped block into the medium red box, and blue rectangular block and green rectangular block into the small yellow box"
      ]
    },
    {
      "task_id": "1-2",
      "scene": "Sorting",
      "model_id": "lingbot-vla",
      "table_score_3": 1.0,
      "trial_score": 0.75,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 16.6,
      "duration_1x": 66.4,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-2/lingbot-vla.mp4",
      "instructions": [
        "Place red rectangular block and red L-shaped block into the medium red box, and blue rectangular block and green rectangular block into the small yellow box"
      ]
    },
    {
      "task_id": "1-3",
      "scene": "Sorting",
      "model_id": "xiaomi-robotics-0",
      "table_score_3": 1.8,
      "trial_score": 0.85,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 19.78,
      "duration_1x": 79.11,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-3/xiaomi-robotics-0.mp4",
      "instructions": [
        "Place red cube into the small red box and yellow cube into the small blue box, leave blue cube on the desk"
      ]
    },
    {
      "task_id": "1-3",
      "scene": "Sorting",
      "model_id": "pi0.5",
      "table_score_3": 1.65,
      "trial_score": 0.6,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 10.04,
      "duration_1x": 40.16,
      "violation_count": 1,
      "video": "assets/videos/rollouts/1-3/pi0.5.mp4",
      "instructions": [
        "Place red cube into the small red box and yellow cube into the small blue box, leave blue cube on the desk"
      ]
    },
    {
      "task_id": "1-3",
      "scene": "Sorting",
      "model_id": "pi0",
      "table_score_3": 1.35,
      "trial_score": 0.45,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 12.96,
      "duration_1x": 51.85,
      "violation_count": 1,
      "video": "assets/videos/rollouts/1-3/pi0.mp4",
      "instructions": [
        "Place red cube into the small red box and yellow cube into the small blue box, leave blue cube on the desk"
      ]
    },
    {
      "task_id": "1-3",
      "scene": "Sorting",
      "model_id": "lingbot-vla-v2",
      "table_score_3": 1.9,
      "trial_score": 1.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "full_success",
      "duration_4x": 12.03,
      "duration_1x": 48.1,
      "violation_count": 0,
      "video": "assets/videos/rollouts/1-3/lingbot-vla-v2.mp4",
      "instructions": [
        "Place red cube into the small red box and yellow cube into the small blue box, leave blue cube on the desk"
      ]
    },
    {
      "task_id": "1-3",
      "scene": "Sorting",
      "model_id": "lingbot-vla",
      "table_score_3": 0.75,
      "trial_score": 0.3,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 14.37,
      "duration_1x": 57.48,
      "violation_count": 1,
      "video": "assets/videos/rollouts/1-3/lingbot-vla.mp4",
      "instructions": [
        "Place red cube into the small red box and yellow cube into the small blue box, leave blue cube on the desk"
      ]
    },
    {
      "task_id": "2-1",
      "scene": "Toaster",
      "model_id": "xiaomi-robotics-0",
      "table_score_3": 2.625,
      "trial_score": 1.0,
      "stages_reached": 2,
      "stages_total": 2,
      "status": "full_success",
      "duration_4x": 21.61,
      "duration_1x": 86.42,
      "violation_count": 0,
      "video": "assets/videos/rollouts/2-1/xiaomi-robotics-0.mp4",
      "instructions": [
        "Place the bread from the front box into the right toaster slot, then slide the gray lever on the left downward, and press the black button on the left",
        "Press the white button on the right, then lift the gray lever on the left upward, and finally place the bread from the left toaster slot into the back box"
      ]
    },
    {
      "task_id": "2-1",
      "scene": "Toaster",
      "model_id": "pi0.5",
      "table_score_3": 2.375,
      "trial_score": 1.0,
      "stages_reached": 2,
      "stages_total": 2,
      "status": "full_success",
      "duration_4x": 11.41,
      "duration_1x": 45.65,
      "violation_count": 0,
      "video": "assets/videos/rollouts/2-1/pi0.5.mp4",
      "instructions": [
        "Place the bread from the front box into the right toaster slot, then slide the gray lever on the left downward, and press the black button on the left",
        "Press the white button on the right, then lift the gray lever on the left upward, and finally place the bread from the left toaster slot into the back box"
      ]
    },
    {
      "task_id": "2-1",
      "scene": "Toaster",
      "model_id": "pi0",
      "table_score_3": 1.75,
      "trial_score": 0.75,
      "stages_reached": 2,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 37.95,
      "duration_1x": 151.78,
      "violation_count": 0,
      "video": "assets/videos/rollouts/2-1/pi0.mp4",
      "instructions": [
        "Place the bread from the front box into the right toaster slot, then slide the gray lever on the left downward, and press the black button on the left",
        "Press the white button on the right, then lift the gray lever on the left upward, and finally place the bread from the left toaster slot into the back box"
      ]
    },
    {
      "task_id": "2-1",
      "scene": "Toaster",
      "model_id": "lingbot-vla-v2",
      "table_score_3": 0.875,
      "trial_score": 0.375,
      "stages_reached": 1,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 14.22,
      "duration_1x": 56.9,
      "violation_count": 0,
      "video": "assets/videos/rollouts/2-1/lingbot-vla-v2.mp4",
      "instructions": [
        "Place the bread from the front box into the right toaster slot, then slide the gray lever on the left downward, and press the black button on the left"
      ]
    },
    {
      "task_id": "2-1",
      "scene": "Toaster",
      "model_id": "lingbot-vla",
      "table_score_3": 0.875,
      "trial_score": 0.375,
      "stages_reached": 1,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 8.57,
      "duration_1x": 34.29,
      "violation_count": 0,
      "video": "assets/videos/rollouts/2-1/lingbot-vla.mp4",
      "instructions": [
        "Place the bread from the front box into the right toaster slot, then slide the gray lever on the left downward, and press the black button on the left"
      ]
    },
    {
      "task_id": "2-2",
      "scene": "Toaster",
      "model_id": "xiaomi-robotics-0",
      "table_score_3": 1.0,
      "trial_score": 0.5,
      "stages_reached": 2,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 34.03,
      "duration_1x": 136.12,
      "violation_count": 0,
      "video": "assets/videos/rollouts/2-2/xiaomi-robotics-0.mp4",
      "instructions": [
        "Place the bread slice on the left side of the bread machine into the back box, and the bread slice on the right side into the front box",
        "Place the bread from the front box into the right toaster slot, then slide the gray lever on the left downward, and press the black button on the left"
      ]
    },
    {
      "task_id": "2-2",
      "scene": "Toaster",
      "model_id": "pi0.5",
      "table_score_3": 0.875,
      "trial_score": 0.375,
      "stages_reached": 1,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 7.49,
      "duration_1x": 29.94,
      "violation_count": 0,
      "video": "assets/videos/rollouts/2-2/pi0.5.mp4",
      "instructions": [
        "Place the bread slice on the left side of the bread machine into the back box, and the bread slice on the right side into the front box"
      ]
    },
    {
      "task_id": "2-2",
      "scene": "Toaster",
      "model_id": "pi0",
      "table_score_3": 0.75,
      "trial_score": 0.375,
      "stages_reached": 2,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 21.48,
      "duration_1x": 85.92,
      "violation_count": 0,
      "video": "assets/videos/rollouts/2-2/pi0.mp4",
      "instructions": [
        "Place the bread slice on the left side of the bread machine into the back box, and the bread slice on the right side into the front box",
        "Place the bread from the front box into the right toaster slot, then slide the gray lever on the left downward, and press the black button on the left"
      ]
    },
    {
      "task_id": "2-2",
      "scene": "Toaster",
      "model_id": "lingbot-vla-v2",
      "table_score_3": 0.375,
      "trial_score": 0.125,
      "stages_reached": 1,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 11.12,
      "duration_1x": 44.46,
      "violation_count": 0,
      "video": "assets/videos/rollouts/2-2/lingbot-vla-v2.mp4",
      "instructions": [
        "Place the bread slice on the left side of the bread machine into the back box, and the bread slice on the right side into the front box"
      ]
    },
    {
      "task_id": "2-2",
      "scene": "Toaster",
      "model_id": "lingbot-vla",
      "table_score_3": 0.25,
      "trial_score": 0.125,
      "stages_reached": 1,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 9.89,
      "duration_1x": 39.55,
      "violation_count": 1,
      "video": "assets/videos/rollouts/2-2/lingbot-vla.mp4",
      "instructions": [
        "Place the bread slice on the left side of the bread machine into the back box, and the bread slice on the right side into the front box"
      ]
    },
    {
      "task_id": "2-3",
      "scene": "Toaster",
      "model_id": "xiaomi-robotics-0",
      "table_score_3": 1.125,
      "trial_score": 0.625,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 24.19,
      "duration_1x": 96.76,
      "violation_count": 2,
      "video": "assets/videos/rollouts/2-3/xiaomi-robotics-0.mp4",
      "instructions": [
        "Place the bread from the back box into the left toaster slot, then slide the gray lever on the left downward, and press the black button on the left"
      ]
    },
    {
      "task_id": "2-3",
      "scene": "Toaster",
      "model_id": "pi0.5",
      "table_score_3": 0.25,
      "trial_score": 0.625,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 22.63,
      "duration_1x": 90.53,
      "violation_count": 1,
      "video": "assets/videos/rollouts/2-3/pi0.5.mp4",
      "instructions": [
        "Place the bread from the back box into the left toaster slot, then slide the gray lever on the left downward, and press the black button on the left"
      ]
    },
    {
      "task_id": "2-3",
      "scene": "Toaster",
      "model_id": "pi0",
      "table_score_3": 0.5,
      "trial_score": 0.375,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 22.51,
      "duration_1x": 90.03,
      "violation_count": 2,
      "video": "assets/videos/rollouts/2-3/pi0.mp4",
      "instructions": [
        "Place the bread from the back box into the left toaster slot, then slide the gray lever on the left downward, and press the black button on the left"
      ]
    },
    {
      "task_id": "2-3",
      "scene": "Toaster",
      "model_id": "lingbot-vla-v2",
      "table_score_3": 0.5,
      "trial_score": 0.375,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "partial",
      "duration_4x": 14.42,
      "duration_1x": 57.68,
      "violation_count": 2,
      "video": "assets/videos/rollouts/2-3/lingbot-vla-v2.mp4",
      "instructions": [
        "Place the bread from the back box into the left toaster slot, then slide the gray lever on the left downward, and press the black button on the left"
      ]
    },
    {
      "task_id": "2-3",
      "scene": "Toaster",
      "model_id": "lingbot-vla",
      "table_score_3": 0.0,
      "trial_score": 0.0,
      "stages_reached": 1,
      "stages_total": 1,
      "status": "failed",
      "duration_4x": 6.71,
      "duration_1x": 26.82,
      "violation_count": 1,
      "video": "assets/videos/rollouts/2-3/lingbot-vla.mp4",
      "instructions": [
        "Place the bread from the back box into the left toaster slot, then slide the gray lever on the left downward, and press the black button on the left"
      ]
    },
    {
      "task_id": "3-1",
      "scene": "Microwave",
      "model_id": "xiaomi-robotics-0",
      "table_score_3": 3.0,
      "trial_score": 1.0,
      "stages_reached": 3,
      "stages_total": 3,
      "status": "full_success",
      "duration_4x": 46.65,
      "duration_1x": 186.6,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-1/xiaomi-robotics-0.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right",
        "Turn the knob counterclockwise from the right to the left, open the door of the microwave, then pull out the drawer"
      ]
    },
    {
      "task_id": "3-1",
      "scene": "Microwave",
      "model_id": "pi0.5",
      "table_score_3": 2.4,
      "trial_score": 0.9,
      "stages_reached": 3,
      "stages_total": 3,
      "status": "near_complete",
      "duration_4x": 23.37,
      "duration_1x": 93.48,
      "violation_count": 2,
      "video": "assets/videos/rollouts/3-1/pi0.5.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right",
        "Turn the knob counterclockwise from the right to the left, open the door of the microwave, then pull out the drawer"
      ]
    },
    {
      "task_id": "3-1",
      "scene": "Microwave",
      "model_id": "pi0",
      "table_score_3": 1.9,
      "trial_score": 1.0,
      "stages_reached": 3,
      "stages_total": 3,
      "status": "full_success",
      "duration_4x": 69.39,
      "duration_1x": 277.58,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-1/pi0.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right",
        "Turn the knob counterclockwise from the right to the left, open the door of the microwave, then pull out the drawer"
      ]
    },
    {
      "task_id": "3-1",
      "scene": "Microwave",
      "model_id": "lingbot-vla-v2",
      "table_score_3": 1.6,
      "trial_score": 0.7,
      "stages_reached": 3,
      "stages_total": 3,
      "status": "partial",
      "duration_4x": 37.85,
      "duration_1x": 151.41,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-1/lingbot-vla-v2.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right",
        "Turn the knob counterclockwise from the right to the left, open the door of the microwave, then pull out the drawer"
      ]
    },
    {
      "task_id": "3-1",
      "scene": "Microwave",
      "model_id": "lingbot-vla",
      "table_score_3": 1.0,
      "trial_score": 0.8,
      "stages_reached": 3,
      "stages_total": 3,
      "status": "partial",
      "duration_4x": 109.65,
      "duration_1x": 438.59,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-1/lingbot-vla.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right",
        "Turn the knob counterclockwise from the right to the left, open the door of the microwave, then pull out the drawer"
      ]
    },
    {
      "task_id": "3-2",
      "scene": "Microwave",
      "model_id": "xiaomi-robotics-0",
      "table_score_3": 1.7,
      "trial_score": 0.6,
      "stages_reached": 2,
      "stages_total": 3,
      "status": "partial",
      "duration_4x": 34.81,
      "duration_1x": 139.26,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-2/xiaomi-robotics-0.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right"
      ]
    },
    {
      "task_id": "3-2",
      "scene": "Microwave",
      "model_id": "pi0.5",
      "table_score_3": 1.0,
      "trial_score": 0.5,
      "stages_reached": 2,
      "stages_total": 3,
      "status": "partial",
      "duration_4x": 27.3,
      "duration_1x": 109.19,
      "violation_count": 2,
      "video": "assets/videos/rollouts/3-2/pi0.5.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right"
      ]
    },
    {
      "task_id": "3-2",
      "scene": "Microwave",
      "model_id": "pi0",
      "table_score_3": 1.1,
      "trial_score": 0.6,
      "stages_reached": 2,
      "stages_total": 3,
      "status": "partial",
      "duration_4x": 74.66,
      "duration_1x": 298.65,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-2/pi0.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right"
      ]
    },
    {
      "task_id": "3-2",
      "scene": "Microwave",
      "model_id": "lingbot-vla-v2",
      "table_score_3": 0.0,
      "trial_score": 0.0,
      "stages_reached": 1,
      "stages_total": 3,
      "status": "failed",
      "duration_4x": 2.26,
      "duration_1x": 9.03,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-2/lingbot-vla-v2.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer"
      ]
    },
    {
      "task_id": "3-2",
      "scene": "Microwave",
      "model_id": "lingbot-vla",
      "table_score_3": 0.0,
      "trial_score": 0.0,
      "stages_reached": 1,
      "stages_total": 3,
      "status": "failed",
      "duration_4x": 1.95,
      "duration_1x": 7.81,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-2/lingbot-vla.mp4",
      "instructions": [
        "Open the door of the microwave, then pull out the drawer"
      ]
    },
    {
      "task_id": "3-3",
      "scene": "Microwave",
      "model_id": "xiaomi-robotics-0",
      "table_score_3": 1.4,
      "trial_score": 0.6,
      "stages_reached": 2,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 26.77,
      "duration_1x": 107.08,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-3/xiaomi-robotics-0.mp4",
      "instructions": [
        "Pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right"
      ]
    },
    {
      "task_id": "3-3",
      "scene": "Microwave",
      "model_id": "pi0.5",
      "table_score_3": 1.1,
      "trial_score": 0.7,
      "stages_reached": 2,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 14.47,
      "duration_1x": 57.89,
      "violation_count": 2,
      "video": "assets/videos/rollouts/3-3/pi0.5.mp4",
      "instructions": [
        "Pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right"
      ]
    },
    {
      "task_id": "3-3",
      "scene": "Microwave",
      "model_id": "pi0",
      "table_score_3": 0.0,
      "trial_score": 0.5,
      "stages_reached": 2,
      "stages_total": 2,
      "status": "partial",
      "duration_4x": 50.33,
      "duration_1x": 201.3,
      "violation_count": 2,
      "video": "assets/videos/rollouts/3-3/pi0.mp4",
      "instructions": [
        "Pull out the drawer",
        "Put the tiramisu in the drawer, push the drawer back, close the door of the microwave, then turn the knob clockwise from the left to the right"
      ]
    },
    {
      "task_id": "3-3",
      "scene": "Microwave",
      "model_id": "lingbot-vla-v2",
      "table_score_3": 0.0,
      "trial_score": 0.0,
      "stages_reached": 1,
      "stages_total": 2,
      "status": "failed",
      "duration_4x": 5.54,
      "duration_1x": 22.16,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-3/lingbot-vla-v2.mp4",
      "instructions": [
        "Pull out the drawer"
      ]
    },
    {
      "task_id": "3-3",
      "scene": "Microwave",
      "model_id": "lingbot-vla",
      "table_score_3": 0.0,
      "trial_score": 0.0,
      "stages_reached": 1,
      "stages_total": 2,
      "status": "failed",
      "duration_4x": 14.85,
      "duration_1x": 59.39,
      "violation_count": 0,
      "video": "assets/videos/rollouts/3-3/lingbot-vla.mp4",
      "instructions": [
        "Pull out the drawer"
      ]
    }
  ]
};
