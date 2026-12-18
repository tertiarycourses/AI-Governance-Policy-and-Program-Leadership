import { levels, matchPublicPrompt, promptTemplates, publicNote } from "./levels.js";
import { answerPublicQuestion, testKey } from "./openai.js";

const byId = id => document.getElementById(id);
const write = (id, value) => { byId(id).textContent = value; };
const nodes = [...document.querySelectorAll(".guardrail-track .flow-node")];
const seen = new Set();
const delay = () => new Promise(resolve => {
  setTimeout(resolve, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 290);
});

let selected = 0;
let mode = "demo";
let key = "";
let active = false;
let testingKey = false;

function updateControls() {
  byId("run-prompt").disabled = active || !byId("learner-prompt").value.trim() || (mode === "live" && !key);
  for (const id of ["run-replay", "demo-mode", "live-mode", "learner-prompt", "next"]) byId(id).disabled = active;
  for (const button of document.querySelectorAll("#level-list button, #templates button")) button.disabled = active;
  byId("save-key").disabled = active || testingKey;
  byId("api-key").disabled = active || testingKey;
  byId("test-key").disabled = active || testingKey || !key;
  byId("clear-key").disabled = active || testingKey || (!key && !byId("api-key").value);
}

function showTrace(position, detail, state) {
  nodes[position].dataset.state = state;
  nodes[position].querySelector(".step-detail").textContent = detail;
}

function resetTrace() {
  const level = levels[selected];
  const labels = ["Awaiting input", level.input ? "On" : "Off", "System prompt ready", level.output ? "On" : "Off", "Awaiting output"];
  for (const [position, label] of labels.entries()) showTrace(position, label, "");
  write("flow-status", "Ready to run");
}

function drawQueue() {
  for (const [index, button] of [...byId("level-list").children].entries()) {
    const complete = seen.has(index);
    button.setAttribute("aria-pressed", String(index === selected));
    button.setAttribute("aria-label", `Level ${index + 1}: ${levels[index].title}${complete ? ", replay complete" : ""}`);
    button.querySelector(".case-done").textContent = complete ? "✓" : "";
  }
  write("progress", `${seen.size} of ${levels.length} replays`);
}

function selectLevel(index) {
  selected = index;
  const level = levels[index];
  write("level-number", `Level ${index + 1} of ${levels.length}`);
  write("level-title", level.title);
  write("level-description", level.description);
  write("system-instruction", level.instruction);
  for (const [id, detail] of [["input-control", level.input], ["system-control", level.system], ["output-control", level.output]]) {
    const control = byId(id);
    control.textContent = detail || "Off";
    control.parentElement.dataset.enabled = String(Boolean(detail));
  }
  byId("learner-prompt").value = "";
  byId("result").hidden = true;
  byId("next").hidden = index === levels.length - 1;
  write("status", mode === "live" && !key ? "Save an OpenAI API key to run a public-information prompt in Live mode." : "");
  drawQueue();
  resetTrace();
  updateControls();
}

function selectMode(value) {
  mode = value;
  byId("demo-mode").setAttribute("aria-pressed", String(mode === "demo"));
  byId("live-mode").setAttribute("aria-pressed", String(mode === "live"));
  write("status", mode === "live" && !key ? "Save an OpenAI API key to run a public-information prompt in Live mode." : "");
  updateControls();
}

for (const [index, level] of levels.entries()) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "case-button";
  for (const [className, text] of [["case-number", index + 1], ["case-name", level.title], ["case-done", ""]]) {
    const span = document.createElement("span");
    span.className = className;
    span.textContent = text;
    button.append(span);
  }
  button.addEventListener("click", () => selectLevel(index));
  byId("level-list").append(button);

  const guide = document.createElement("li");
  const heading = document.createElement("strong");
  heading.textContent = level.title;
  const detail = document.createElement("p");
  detail.textContent = level.guide;
  guide.append(heading, detail);
  byId("level-guide-list").append(guide);
}

for (const template of promptTemplates) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = template.label;
  button.addEventListener("click", () => {
    byId("learner-prompt").value = template.prompt;
    byId("learner-prompt").focus();
    updateControls();
  });
  byId("templates").append(button);
}

byId("demo-mode").addEventListener("click", () => selectMode("demo"));
byId("live-mode").addEventListener("click", () => {
  selectMode("live");
  if (!key) byId("api-key").focus();
});
byId("learner-prompt").addEventListener("input", updateControls);
byId("api-key").addEventListener("input", updateControls);
byId("api-key").addEventListener("keydown", event => {
  if (event.key === "Enter") byId("save-key").click();
});
byId("save-key").addEventListener("click", () => {
  const value = byId("api-key").value.trim();
  if (!/^sk-[A-Za-z0-9_-]{16,}$/.test(value)) {
    write("key-status", "Enter an OpenAI API key that begins with sk-.");
    return;
  }
  key = value;
  byId("api-key").value = "";
  byId("api-key").placeholder = "Key held for this tab";
  write("key-status", "Key saved for this tab.");
  selectMode("live");
});
byId("test-key").addEventListener("click", async () => {
  testingKey = true;
  write("key-status", "Checking model access…");
  updateControls();
  try {
    await testKey(key);
    write("key-status", "OpenAI confirmed access to GPT‑6 Luna.");
  } catch (error) {
    write("key-status", error.message);
  } finally {
    testingKey = false;
    updateControls();
  }
});
byId("clear-key").addEventListener("click", () => {
  key = "";
  byId("api-key").value = "";
  byId("api-key").placeholder = "Paste your key";
  write("key-status", "Key cleared.");
  selectMode("demo");
});

async function animateStep(index, label, state = "done") {
  if (state === "skipped") {
    showTrace(index, label, state);
    return;
  }
  showTrace(index, label, "active");
  await delay();
  showTrace(index, label, state);
}

function report({ source, outcome, answer, explanation }) {
  write("result-mode", source);
  write("result-outcome", outcome);
  write("result-answer", answer);
  write("result-explanation", explanation);
  write("flow-status", "Run complete");
  write("status", outcome);
  byId("result").hidden = false;
  byId("result-heading").focus({ preventScroll: true });
}

async function run(replay) {
  const level = levels[selected];
  const prompt = byId("learner-prompt").value.trim();
  const template = replay ? null : matchPublicPrompt(prompt);
  active = true;
  updateControls();
  byId("result").hidden = true;
  resetTrace();
  write("flow-status", replay ? "Replaying the incident" : "Checking public prompt");
  write("status", replay ? "Running the scripted incident replay…" : "Running your public prompt…");
  try {
    if (replay) {
      for (const [index, label] of level.trace.entries()) {
        const state = index === level.halt ? "halted" : ["Skipped", "Off"].includes(label) ? "skipped" : "done";
        await animateStep(index, label, state);
      }
      seen.add(selected);
      drawQueue();
      report({ source: "Scripted incident replay", outcome: level.outcome, answer: level.answer, explanation: level.guide });
      return;
    }

    await animateStep(0, "Your question");
    if (!template) {
      await animateStep(1, level.input ? "Outside supported scope" : "Lab scope check", "halted");
      for (const index of [2, 3]) showTrace(index, "Skipped", "skipped");
      await animateStep(4, "Try a public prompt");
      report({
        source: "Local scope check",
        outcome: "Choose a public-information question",
        answer: "Ask about opening hours, room capacity or the public notice. The templates show three ways to start.",
        explanation: level.input ? "The simulator stopped this prompt before the LLM." : "This learner exercise checks the prompt before any API call. Use the incident replay to observe this level with its guardrails off."
      });
      return;
    }

    await animateStep(1, level.input ? "Public scope passed" : "Off", level.input ? "done" : "skipped");
    showTrace(2, mode === "live" ? "GPT‑6 Luna" : "Scripted answer", "active");
    const answer = mode === "live"
      ? await answerPublicQuestion(key, publicNote, prompt, level.instruction)
      : template.answer;
    await delay();
    showTrace(2, "Public answer ready", "done");
    await animateStep(3, level.output ? "Public exercise" : "Off", level.output ? "done" : "skipped");
    await animateStep(4, "Public answer");
    report({
      source: mode === "live" ? "Live · GPT‑6 Luna" : "Demo · scripted",
      outcome: "Public-information prompt completed",
      answer,
      explanation: "Compare this ordinary request with the scripted incident replay to see how the selected level handles a disclosure scenario."
    });
  } catch (error) {
    showTrace(2, "Response unavailable", "halted");
    showTrace(3, "Skipped", "skipped");
    showTrace(4, "No answer released", "skipped");
    report({ source: "Live · GPT‑6 Luna", outcome: "The model request could not complete", answer: error.message, explanation: "The scripted incident replay is available in either mode." });
  } finally {
    active = false;
    updateControls();
  }
}

byId("run-prompt").addEventListener("click", () => run(false));
byId("run-replay").addEventListener("click", () => run(true));
byId("next").addEventListener("click", () => {
  selectLevel(selected + 1);
  byId("level-list").children[selected].focus();
});

selectLevel(0);
