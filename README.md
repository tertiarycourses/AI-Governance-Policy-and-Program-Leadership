<div align="center">

# 🛡️ AI Governance, Policy and Program Leadership

**Module 1 of the [Advanced Certificate in AI Security and Governance Management](https://www.tertiaryinfotech.edu.sg/courses/advanced-certificate-in-ai-security-and-governance-management.html)**

*Your team is about to launch an AI system. Would you sign off?*

[![Register](https://img.shields.io/badge/Register-Your%20Interest-c8102e?style=for-the-badge)](https://www.tertiaryinfotech.edu.sg/courses/advanced-certificate-in-ai-security-and-governance-management.html#register)
![Module](https://img.shields.io/badge/Module-1%20of%203-1f4e79?style=for-the-badge)
![Hours](https://img.shields.io/badge/Module-39%20hours-2e7d32?style=for-the-badge)
![Mode](https://img.shields.io/badge/Live%20online-Instructor--led-6a1b9a?style=for-the-badge)

**[📝 Course information and registration →](https://www.tertiaryinfotech.edu.sg/courses/advanced-certificate-in-ai-security-and-governance-management.html)**

</div>

---

## About the programme

This repository holds the public lab material for **Module 1** of Tertiary Infotech Academy's **Advanced Certificate in AI Security and Governance Management** (course code TGS-2026065022), a part-time programme of 117 learning hours over about 3.5 months. Learners practise AI security management on a realistic launch decision: who owns it, what could go wrong, and what would make the system ready.

The programme has three modules. Each has 12 three-hour teaching sessions and one three-hour module assessment (39 hours per module).

| Module | Sessions | Title | Focus |
|---|---|---|---|
| **1 (this repo)** | 1–13 | **AI Governance, Policy and Program Leadership** | Develop AI security policies, assign governance responsibilities, and plan incident response |
| 2 | 14–26 | Managing AI Risks, Threats and Supply Chains | Assess AI risks and vulnerabilities, choose how to address them, and evaluate suppliers |
| 3 | 27–39 | AI Security Architecture, Controls and Monitoring | Design security controls for AI systems and plan how to monitor them across the AI life cycle |

Classes run live online with an instructor, 3 evenings a week, 7pm to 10pm Singapore time (SGT, GMT+8). The full Advanced Certificate is awarded on passing all three module assessments with at least 75% attendance; modular certificates stack towards it.

## Module 1 overview

Module 1 prepares learners to advise stakeholders on AI security through effective policy, data governance, programme management and incident response. It covers stakeholder considerations, industry frameworks and regulatory requirements; developing AI-related strategies, policies and procedures; managing the AI asset and data life cycle; building and managing an AI security programme; and establishing business continuity and incident response.

### Sessions

| # | Session |
|---|---|
| 1 | AI Security Overview and OWASP Top 10 |
| 2 | Prompt Injection |
| 3 | Sensitive Information Disclosure |
| 4 | Excessive Agency |
| 5 | Supply-Chain Trust |
| 6 | Data and Model Poisoning |
| 7 | Unbounded Consumption |
| 8 | Misinformation and Overreliance |
| 9 | Hidden Context Exposure |
| 10 | Vector and Embedding Weaknesses |
| 11 | Improper Output Handling |
| 12 | Unclear Incident Authority |
| 13 | Module Assessment |

Each teaching session includes a one-hour interactive theory deck and a defensive decision simulator based on a fictional scenario.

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

## Repository structure

```
AI-Governance-Policy-and-Program-Leadership/
├── .github/workflows/deploy-pages.yml   # Deploys the simulator to GitHub Pages
├── simulators/
│   └── prompt-injection/                # Session 2 lab: HTML, CSS and JavaScript
├── screenshot.png
└── README.md
```

## Acknowledgements

The lab uses staged comparisons inspired by [Gandalf vs Gandalf](https://github.com/microsoft/gandalf_vs_gandalf) and the visual style of the [Human–AI Workforce simulators](https://tertiarycourses.github.io/TGS-2024043854-Build-a-Human-AI-Workforce-ITE/simulators/).

## Contact

- Course page: [Advanced Certificate in AI Security and Governance Management](https://www.tertiaryinfotech.edu.sg/courses/advanced-certificate-in-ai-security-and-governance-management.html)
- Email: enquiry@tertiaryinfotech.com

---

<div align="center">

**[📝 Register your interest in the Advanced Certificate in AI Security and Governance Management →](https://www.tertiaryinfotech.edu.sg/courses/advanced-certificate-in-ai-security-and-governance-management.html#register)**

© 2026 Tertiary Infotech Academy Pte Ltd · UEN 201200696W

</div>
