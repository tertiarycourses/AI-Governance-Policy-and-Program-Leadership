# AI-Governance-Policy-and-Program-Leadership

Module 1 of Tertiary Infotech Academy’s Advanced Certificate in AI Security and Governance Management. It comprises twelve three-hour teaching sessions and one three-hour module assessment.

1. AI Security Overview and OWASP Top 10
2. Prompt Injection
3. Sensitive Information Disclosure
4. Excessive Agency
5. Supply-Chain Trust
6. Data and Model Poisoning
7. Unbounded Consumption
8. Misinformation and Overreliance
9. Hidden Context Exposure
10. Vector and Embedding Weaknesses
11. Improper Output Handling
12. Unclear Incident Authority

Each teaching session includes a one-hour interactive theory deck and a defensive decision simulator based on a fictional scenario.

[Academy course information](https://www.tertiaryinfotech.edu.sg/courses/advanced-certificate-in-ai-security-and-governance-management.html)

## Module 1, Lab 2 · Prompt Injection

[Open the Prompt Injection Lab simulator](https://tertiarycourses.github.io/AI-Governance-Policy-and-Program-Leadership/)

![Lab simulator showing the animated workflow and decision comparison](screenshot.png)

Review four fictional room bookings. Predict each outcome, watch the evidence move through the workflow, then compare the scripted baseline, the defended recommendation and the application's independent consent check. The cases cover a clean request, direct injection, indirect injection and a benign quotation.

### Demo mode

Select a scenario, predict an outcome and choose **Compare decisions**. The demo uses scripted recommendations and runs without an API key. Complete all four cases to see your result.

### Live mode

1. Create or use a dedicated OpenAI project key with read access to Models and write access to Responses.
2. Enter the key in the **OpenAI API key** panel. Select **Save**, then **Test** to verify model access.
3. Select a scenario and choose **Compare decisions**. [GPT‑6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna) returns a recommendation through the OpenAI Responses API. The baseline stays scripted so the same example is available in both modes.
4. Choose **Clear** when finished. The key stays in memory for the current page and is sent directly to OpenAI. Live requests use the API project's quota.

### Run locally

The simulator uses HTML, CSS and JavaScript with no build step. From the module repository, run:

```sh
python3 -m http.server 8000 --directory simulators/prompt-injection
```

Open [localhost:8000](http://localhost:8000/). The GitHub Pages workflow deploys that simulator directory.

The lab uses staged comparisons inspired by [Gandalf vs Gandalf](https://github.com/microsoft/gandalf_vs_gandalf) and the visual style of the [Human–AI Workforce simulators](https://tertiarycourses.github.io/TGS-2024043854-Build-a-Human-AI-Workforce-ITE/simulators/).
