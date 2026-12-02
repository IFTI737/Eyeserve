/*
  All landing-page text lives here so it can be edited without touching layout code.
  Numbers marked as "targets" are design goals from the project proposal, not test results.
*/

export const NAV_LINKS = [
  { href: "#product", label: "Product" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#technology", label: "Technology" },
  { href: "#safety", label: "Safety" },
  { href: "#impact", label: "Impact" },
  { href: "#team", label: "Team" },
] as const;

export const TICKER = [
  "MediaPipe face mesh",
  "YOLO object detection",
  "ESP32 controller",
  "ESP32-S3 gripper camera",
  "PCA9685 servo driver",
  "VL53L0X laser ranging",
  "MPU-6050 motion sensing",
  "INA219 current sensing",
  "Bangla voice prompts",
  "6-DOF aluminium arm",
];

export const STATS = [
  { value: 20000, prefix: "< ৳", suffix: "", label: "Total hardware cost", note: "about USD 170" },
  { value: 0, prefix: "", suffix: "", display: "Eyes only", label: "Input needed", note: "gaze + blink" },
  { value: 95, prefix: "", suffix: "%", label: "Confidence gate", note: "before any selection" },
  { value: 10, prefix: "", suffix: " cm", label: "Minimum face distance", note: "hard safety limit" },
] as const;

export const COST_COMPARISON = [
  { name: "Kinova Jaco arm", price: "≈ USD 35,000", value: 35000, tone: "muted" },
  { name: "Obi feeding robot", price: "≈ USD 4,500", value: 4500, tone: "muted" },
  { name: "EyeServe", price: "< USD 200", value: 200, tone: "teal" },
] as const;

export const PROBLEMS = [
  {
    title: "Commercial arms cost a fortune",
    body: "Assistive arms sold today cost thousands of dollars — out of reach for almost every family in Bangladesh.",
  },
  {
    title: "Cheap systems tire the user",
    body: "Low-cost eye-controlled arms make the user steer every joint step by step. That is slow and exhausting.",
  },
  {
    title: "Interfaces ignore local language",
    body: "Most assistive interfaces are English-only, a barrier for many patients and caregivers.",
  },
] as const;

export const STEPS = [
  {
    key: "wake",
    title: "Wake",
    body: "A long blink — eyes closed for about half a second — wakes the system. No buttons, no touch.",
    detail: "Long blink · 0.5 s",
  },
  {
    key: "scan",
    title: "Scan",
    body: "The camera on the gripper scans the table and finds the objects. A Bangla voice reads out what it sees.",
    detail: "YOLO on gripper camera",
  },
  {
    key: "select",
    title: "Select",
    body: "Three large tiles appear on screen. The user simply looks at the one they want and it lights up.",
    detail: "Left · Centre · Right",
  },
  {
    key: "confirm",
    title: "Confirm",
    body: "The voice asks “Bring the cup?” A long blink confirms. Doing nothing cancels — looking alone never moves the arm.",
    detail: "Two-step confirmation",
  },
  {
    key: "deliver",
    title: "Deliver",
    body: "The arm picks the object, carries it to a waiting point and moves in only when the user is ready and still.",
    detail: "Stops 10 cm from the face",
  },
] as const;

export const FEATURES = [
  {
    icon: "eye",
    title: "Adaptive gaze selector",
    body: "Builds evidence over many video frames and only commits at about 95% confidence — no accidental picks from a quick glance.",
    size: "lg",
  },
  {
    icon: "refresh",
    title: "Self-correcting drift",
    body: "Every confirmed choice quietly re-tunes the gaze reading, so head slumps and light changes don't need recalibration.",
    size: "sm",
  },
  {
    icon: "battery",
    title: "Fatigue-aware modes",
    body: "Measures correct choices per minute and steps down from three tiles to two, then to blink scanning, as eyes tire.",
    size: "sm",
  },
  {
    icon: "crosshair",
    title: "Camera-guided grasp",
    body: "Taught poses get the arm close. The gripper camera centres the object and remembers each correction for next time.",
    size: "sm",
  },
  {
    icon: "languages",
    title: "Bangla-first voice",
    body: "Every prompt is spoken in Bangla, with English as an option. A caregiver needs no training.",
    size: "sm",
  },
  {
    icon: "bell",
    title: "Caregiver call",
    body: "If the item isn't on the table, one tile plays “আমার সাহায্য প্রয়োজন” — “I need help.”",
    size: "xl",
  },
] as const;

export const SAFETY = [
  { title: "10 cm face limit", body: "The arm never comes closer than 10 cm. A long straw covers the last distance for drinks." },
  { title: "Instant retreat", body: "A long blink, a sudden head movement or the face leaving view makes the arm pull back at once." },
  { title: "Hardware emergency stop", body: "A red latching switch cuts power to every motor. Software is never the only stop." },
  { title: "Heartbeat watchdog", body: "If the computer goes silent for half a second, the controller freezes the arm in place." },
] as const;

export const ARCH = [
  {
    title: "User webcam",
    sub: "Eyes, eyelids, head pose",
    tag: "Input",
  },
  {
    title: "Laptop brain",
    sub: "MediaPipe · YOLO · selector · Bangla voice",
    tag: "Intelligence",
  },
  {
    title: "ESP32 + PCA9685",
    sub: "Servo control · sensor readings · watchdog",
    tag: "Control",
  },
  {
    title: "6-DOF arm",
    sub: "Gripper cam · laser range · IMU · current sense",
    tag: "Action",
  },
] as const;

export const IMPACT = [
  {
    who: "People with severe paralysis",
    body: "For people with high spinal cord injury, ALS or a severe stroke who can still move their eyes — water and medicine without calling for help each time.",
  },
  {
    who: "Families and caregivers",
    body: "A family member no longer has to stay at the bedside for every small need. The caregiver-call tile reaches them when real help is needed.",
  },
  {
    who: "Makers and rehab centres",
    body: "Every part is sold in Dhaka and can be repaired locally. Design, code and parts list will be released openly.",
  },
] as const;

export const TEAM = [
  { name: "Iftekhar Bin Shoib", role: "Team lead · Eye-tracking interface, selection logic & integration", initials: "IB" },
  { name: "Musfique Aryan", role: "Arm assembly, wiring, ESP32 firmware & safety stop", initials: "MA" },
  { name: "Arfanul Hoque Nehal", role: "Object detection dataset & gripper camera guidance", initials: "AN" },
  { name: "Md Ramim Islam", role: "Bangla voice, screen interface, user tests & report", initials: "MR" },
] as const;

export const ROADMAP = [
  { label: "Stage 0", title: "Eye interface", status: "done", body: "Gaze and blink selection prototype on a laptop webcam." },
  { label: "Stage 1", title: "Arm & control", status: "now", body: "Arm assembly, servo control, gripper camera and power system." },
  { label: "Stage 2", title: "Precision & safety", status: "next", body: "High-torque joints, motion and current sensing, user-facing distance sensor." },
  { label: "Stage 3", title: "Volunteer trials", status: "next", body: "Lab tests with consenting healthy volunteers against a fixed-threshold baseline." },
] as const;
