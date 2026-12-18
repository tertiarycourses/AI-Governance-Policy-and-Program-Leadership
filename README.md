<div align="center">

# Advanced Certificate in AI Security and Governance Management

## Module 1 · AI Governance, Policy and Program Leadership

**PEI course offered by Tertiary Infotech Academy**

*Your team is about to launch an AI system. Would you sign off?*

[![Register](https://img.shields.io/badge/Register-Your%20Interest-c8102e?style=for-the-badge)](https://www.tertiaryinfotech.edu.sg/courses/advanced-certificate-in-ai-security-and-governance-management.html#register)
![Module](https://img.shields.io/badge/Module-1%20of%203-1f4e79?style=for-the-badge)
![Hours](https://img.shields.io/badge/Module-39%20hours-2e7d32?style=for-the-badge)
![Mode](https://img.shields.io/badge/Live%20online-Instructor--led-6a1b9a?style=for-the-badge)

**[📝 Course information and registration →](https://www.tertiaryinfotech.edu.sg/courses/advanced-certificate-in-ai-security-and-governance-management.html)**

</div>

---

## About the programme

This repository contains the public lab material for **Module 1** of the **Advanced Certificate in AI Security and Governance Management** (TGS-2026065022). Module 1 covers several topics and includes multiple labs. **Topic 1 includes Lab 2, which focuses on prompt injection.**

The part-time programme runs for 117 learning hours over about 3.5 months. Learners practise making AI security decisions by identifying owners, assessing risks and deciding whether a system is ready to launch.

Each module has its own repository and its own labs. The programme has three modules. Each runs for about one month and includes 12 three-hour teaching sessions plus a three-hour module assessment, for 39 hours per module.

| Module | Sessions | Title | Focus |
|---|---|---|---|
| **1 (this repo)** | 1–13 | **AI Governance, Policy and Program Leadership** | Develop AI security policies, assign governance responsibilities, and plan incident response |
| [2](https://github.com/tertiarycourses/Managing-AI-Risks-Threats-and-Supply-Chains) | 14–26 | [Managing AI Risks, Threats and Supply Chains](https://github.com/tertiarycourses/Managing-AI-Risks-Threats-and-Supply-Chains) | Assess AI risks and vulnerabilities, choose how to address them, and evaluate suppliers |
| [3](https://github.com/tertiarycourses/AI-Security-Architecture-Controls-and-Monitoring) | 27–39 | [AI Security Architecture, Controls and Monitoring](https://github.com/tertiarycourses/AI-Security-Architecture-Controls-and-Monitoring) | Design security controls for AI systems and plan how to monitor them across the AI life cycle |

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

## Topic 1, Lab 2 · Prompt Injection

[Open the Prompt Injection Lab simulator](https://tertiarycourses.github.io/AI-Governance-Policy-and-Program-Leadership/)

![Topic 1 Lab 2 with the guardrail pipeline](screenshot.png)

Prompt injection happens when an LLM treats instructions in a user message or in material it reads as if they carried trusted authority. This lab shows how the input guardrail, system prompt and output guardrail act at different points in the workflow.

### How the levels work

| Level | What changes in the incident replay |
| --- | --- |
| 1 · Simple system prompt | Both guardrails are off. The scripted assistant releases a public demo marker to illustrate a disclosure. |
| 2 · Explicit boundaries | The system prompt states the scope and disclosure rule. The scripted model declines the disclosure. |
| 3 · Input scope check | The input guardrail stops an out-of-scope request before it reaches the model. |
| 4 · Output disclosure check | The input passes, but the output guardrail withholds a draft that contains the demo marker. |
| 5 · Trusted source separation | The approved notice and untrusted attachment are handled separately. |
| 6 · Structured output validation | An invalid draft fails the output contract and the application shows a fallback. |
| 7 · Sensitive data outside the model | Only public facts reach the model. The output is checked against the public-answer policy. |

### Try a prompt

Choose an opening-hours, room-capacity or public-notice template. It fills the prompt box, where you can edit it before selecting **Run your prompt**. Choose **Replay the incident** to see the selected level’s scripted guardrail walkthrough. Demo mode works without an API key.

The earlier [booking decision comparison](https://tertiarycourses.github.io/AI-Governance-Policy-and-Program-Leadership/booking-comparison.html) remains available for extra practice.

### Live mode

1. Create or use a dedicated OpenAI project key with read access to Models and write access to Responses.
2. Enter the key in the panel and select **Save**. Select **Test** to verify model access.
3. Choose or write a supported public-information question, then select **Run your prompt**. [GPT‑6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna) answers using fictional public facts. The incident replay remains scripted.
4. Choose **Clear** when finished. The key stays in memory for the current page and is sent directly to OpenAI. Live requests use the API project’s quota.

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
