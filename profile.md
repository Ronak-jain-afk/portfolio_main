# Ronak Jain — Complete Developer & AI/ML Portfolio Profile

> **Source Verification Note:** This profile was compiled directly from public data on [GitHub (`Ronak-jain-afk`)](https://github.com/Ronak-jain-afk) and [Hugging Face (`ftpxain`)](https://huggingface.co/ftpxain), supplemented with verified education details. Automated access to [LinkedIn (`ronak-jain-0bb5a7330`)](https://www.linkedin.com/in/ronak-jain-0bb5a7330/) is blocked by LinkedIn's `robots.txt` and is not publicly indexed, so formal work/internship history or certifications (if any) remain optional fields for Ronak to confirm manually.

---

## 1. Identity & Hero Section

| Field | Value |
| --- | --- |
| **Full Name** | Ronak Jain |
| **Primary Handles** | `Ronak-jain-afk` (GitHub) · `ftpxain` / `xainfx` (Hugging Face) |
| **Email** | `ronakjain4448@gmail.com` |
| **Headline** | Developer • AI/ML Builder • Security Enthusiast |
| **Sub-roles / Typing Titles** | `BCA Student (2027)` · `Aspiring Cybersecurity Engineer` · `AI/ML Builder` |
| **Primary Tagline** | Building real-world tools, automating workflows, and exploring intelligent systems. |
| **GitHub Bio** | Trying to be as versatile as I could. |
| **Sign-off / Motto** | "Building today for a more secure tomorrow." |
| **Avatar Image URL** | `https://avatars.githubusercontent.com/u/219406811?v=4` |
| **Education** | Bachelor of Computer Applications (BCA), Class of 2027 |
| **Institution / Location** | Aditya Degree College, Rajahmundry, Andhra Pradesh, India. |

### Social & Platform Links

| Platform | Handle / Label | URL |
| --- | --- | --- |
| **GitHub** | `@Ronak-jain-afk` | `https://github.com/Ronak-jain-afk` |
| **Hugging Face** | `@ftpxain` (`xainfx`) | `https://huggingface.co/ftpxain` |
| **LinkedIn** | `ronak-jain-0bb5a7330` | `https://www.linkedin.com/in/ronak-jain-0bb5a7330/` |
| **X (Twitter)** | `@__ronakjain_` | `https://x.com/__ronakjain_` |
| **Instagram** | `@__ronak.jain_` | `https://www.instagram.com/__ronak.jain_` |
| **Email** | `ronakjain4448@gmail.com` | `mailto:ronakjain4448@gmail.com` |
| **Previous Portfolio (Legacy)** | GitHub Pages | `https://ronak-jain-afk.github.io/RonaksPortfolio/` |
### Profile Metrics (Observed Snapshot)
- **GitHub Followers:** 90 · **Following:** 59
- **Public GitHub Repositories:** 44 (Account created: July 5, 2025)
- **Hugging Face Releases:** 2 Models (`nirnay-0.5b`, `vak`), 1 Dataset (`hindi-24khz-synthetic-tts-10k`), 1 Interactive Space (`nirnay-demo`)

---

## 2. About & Bio Copy (Ready for Portfolio UI)

### Short Bio (Hero / Card)
> I build secure developer tooling, local-first desktop apps, and practical AI systems. As a BCA (2027) student working across applied ML, foundational LLMs, and cybersecurity, I focus on turning complex ideas into fast, private, and reliable software.

### Medium Bio (About Section)
> I am a developer, AI/ML builder, and security enthusiast pursuing a Bachelor of Computer Applications (graduating 2027). My work sits at the intersection of applied machine learning, autonomous local-first agents, native desktop engineering, and cybersecurity. From pretraining a 55M-parameter decoder LLM from scratch and distilling sub-30ms System-1 decision models on a single 6 GB laptop GPU, to shipping Rust/Tauri desktop apps and static analysis/security CLIs, I prioritize privacy, real-world reliability, and clean engineering over flashy demos.

### Currently Exploring (From GitHub Profile)
- **LLM Fine-Tuning:** Exploring and researching techniques for fine-tuning and distilling LLMs
- **Training LLMs from Scratch:** Researching transformer architectures and pretraining pipelines in PyTorch
- **Rust Programming:** Building native desktop backends, system hooks, and high-performance CLIs
- **AI Agents:** Autonomous pipelines, local LLM tooling, and MCP/agent-verification integrations

---

## 3. Core Domains of Expertise

1. **Applied AI, LLM Training & Model Distillation**
   - Pretraining compact decoder-only transformers from scratch (`Vak` — 54.9M params across 1.0B tokens on a single RTX 4050 6 GB Laptop GPU using Muon + AdamW, RoPE, SwiGLU, GQA, and QK-Norm).
   - Non-autoregressive System-1 decision model distillation and post-hoc temperature calibration (`Nirnay-0.5B` on `Qwen2.5-0.5B`, evaluated on all 137 tasks of the S1MB English v1 benchmark).
   - Synthetic speech dataset generation & ASR round-trip verification (`hindi-24khz-synthetic-tts-10k` with AI4Bharat IndicF5 + `faster-whisper`), Wav2Vec2 ASR fine-tuning (`Speech-to-text`), and CNN facial emotion recognition (`emotion-recognition`).

2. **Local-First Autonomous AI Agents & Voice Tooling**
   - Privacy-first, zero-telemetry local agent orchestration (`KNIGHT` with FastAPI, LangGraph, FastEmbed ONNX semantic memory, Whistle on-device ASR, `llama.cpp`, and SSRF defense; `Auto-Agent` sandboxed coding CLI).
   - On-device Windows dictation (`Pitch` with Rust low-level keyboard hooks, Whistle local ASR + Groq Whisper fallback, and local `llama.cpp` S1-mini grammar polish).
   - AI coding agent reliability tooling (`reality-check` OpenCode plugin/skill to prevent agent hallucinations via filesystem/manifest/symbol verification).

3. **Cybersecurity, Privacy & Developer Security Tooling**
   - Pre-commit secret scanning (`GitSafe` — 24 built-in rules, Shannon entropy checks, SARIF/JSON output, CI support).
   - Authenticated file/directory encryption (`cryptlock` — AES-256-GCM, Argon2id, streaming encryption, image steganography hidden vaults, self-destructing vaults).
   - ML phishing URL detection (`linksentry` — 111 extracted features, RandomForest/XGBoost/LightGBM, CLI + Streamlit UI).
   - External Attack Surface Management (`SIDB` — Shodan/network discovery + FastAPI risk engine), Docker script sandboxing (`SafeBox`), behavioral malware telemetry (`MalwareDNA` — ETW-TI, Redpanda, Memgraph, YARA), and Android app permission auditing (`Permcheck`).

4. **Native Desktop Systems & Full-Stack Web Engineering**
   - Cross-platform local-first desktop apps built with **Rust + Tauri v2 + SQLite/FTS5** (`Pitch`, `RE-Invoice`, `30Day`, `muwon`) as well as **Electron + `node:sqlite`** (`RE-Invoice-Electron`).
   - High-performance Rust AST static analysis CLIs (`Delve` with `tree-sitter`) and Go terminal TUIs (`palette`).
   - Modern TypeScript / React / Next.js / Tailwind web applications and landing pages (`portfolio`, `demo-cafe`, `demo-interior`, `demo-dentist`, `Whisper` WebRTC E2EE chat, `miniproject2` MERN attendance platform).

---

## 4. Technical Skills & Tech Stack

| Category | Technologies & Tools |
| --- | --- |
| **Languages** | Python, Rust, TypeScript, JavaScript, C, C++, Go, Java, GDScript, Bash/PowerShell, HTML5, CSS3, SQL |
| **AI / ML & Deep Learning** | PyTorch (`torch.compile`, BF16/SDPA), Hugging Face `transformers`, LoRA/PEFT, Knowledge Distillation, TensorFlow/Keras, scikit-learn, XGBoost, LightGBM, SentencePiece, `llama.cpp`, Ollama, FastEmbed (ONNX), OpenCV, MediaPipe, Wav2Vec2, IndicF5, `faster-whisper` |
| **Agentic & LLM Tooling** | LangGraph, LangChain, Model Context Protocol (MCP), OpenCode Plugins, OpenAI / Anthropic / Gemini / Groq / OpenRouter APIs, RAG & Semantic Memory |
| **Desktop & Systems** | Tauri v2, Electron, Windows Low-Level Hooks, `cpal`, SQLite (`rusqlite`, `node:sqlite`, FTS5), `tree-sitter` |
| **Web Frontend & Backend** | React 18/19, Next.js 16, SolidJS, Vite, Tailwind CSS, shadcn/ui, GSAP, Lenis, Three.js / React Three Fiber, Framer Motion, FastAPI, Express.js, Flask, Streamlit, WebRTC / PeerJS, MongoDB |
| **Cybersecurity & DevSecOps** | AES-256-GCM, Argon2id, Web Crypto API (PBKDF2), SSRF Defense, CSP, SARIF, YARA, ETW-TI, Nmap, Shodan API, Docker Sandboxing |
| **Tools & Infrastructure** | Git, GitHub Actions, Docker, Linux, Astral `uv`, Ruff, Pytest, Vitest, Memgraph, Redpanda, Vercel, Cloudflare Pages |
| **Local Training Hardware** | NVIDIA GeForce RTX 4050 Laptop GPU (6 GB VRAM) — used for `Vak` pretraining & `Nirnay` distillation/benchmarking |

---

## 5. Hugging Face Releases (Models, Datasets & Spaces)

### 5.1 Models

#### 1. `ftpxain/nirnay-0.5b` — Nirnay (निर्णय) - 0.5B (v1.0)
- **URL:** `https://huggingface.co/ftpxain/nirnay-0.5b`
- **GitHub Repo:** `https://github.com/Ronak-jain-afk/Nirnay`
- **Live Demo Space:** `https://huggingface.co/spaces/ftpxain/nirnay-demo`
- **Base Model:** `Qwen/Qwen2.5-0.5B` (494M parameters)
- **Task / Paradigm:** `text-classification` · Non-autoregressive "System One" calibrated decision model
- **License:** Apache 2.0
- **Architecture & Training:**
  - Single forward pass extracts the final token hidden state (`896` dims) and projects directly onto candidate option weights, bypassing the 152k-vocabulary LM head and KV-cache.
  - Adapted with 16-bit LoRA ($r=16, \alpha=32$) across linear projection layers (`q, k, v, o, gate, up, down`).
  - Compound objective combining Cross-Entropy and Ranked Probability Score ($\mathcal{L}_{\text{CE}} + \lambda_{\text{RPS}}\mathcal{L}_{\text{RPS}}$) for ordinal scoring.
  - Distilled on **655,806** teacher-distilled decisions (`SargeDev/jev-distill-corpus-v3`), with post-hoc temperature scaling ($\tau = 1.0456$).
- **Three Decision Primitives:** `noul` (binary verification), `choice` (multi-class candidate routing), `score` (0–5 ordinal rating).
- **Verified Benchmarks & Performance (Single RTX 4050 Laptop GPU 6 GB, BF16):**
  - **In-distribution (`test_set_30k`, 1k samples):** `99.60%` Top-1 Accuracy · `0.0001` Brier Score · `27.45 ms` mean latency (`36.4 decisions/sec`) · `1.4 GB` VRAM
  - **Calibration Split (5k samples):** `84.88%` Top-1 Accuracy · `0.0252` Brier Score · `32.37 ms` mean latency (`43.77 ms` P95)
  - **Out-of-distribution (`ood`, 1k samples):** `73.00%` Top-1 Accuracy · `40.27 ms` mean latency
  - **Official S1MB Benchmark (English v1 — 137 tasks, 14,009 cases):**
    - **S1MB Task Avg:** **8.97** (surpasses `minojev` 1.72B at `7.93` and `JevForge-0.8B` at `1.92`)
    - **Noul (59 tasks):** **15.79** (outperforms `laya-multilingual` 322M at `14.01`)
    - **Choice (57 tasks):** **10.82**
    - **Score (21 tasks):** **0.29**

#### 2. `ftpxain/vak` — Vak (54.9M Parameter Decoder LLM)
- **URL:** `https://huggingface.co/ftpxain/vak`
- **GitHub Repo:** `https://github.com/Ronak-jain-afk/Vak`
- **Task:** `text-generation` (Causal LM trained from scratch)
- **License:** Apache 2.0
- **Architecture Specifications:**
  - **Parameters:** `54,940,416` (54.9M) — plus earlier `28.3M` checkpoint included for scaling comparison
  - **Layers / Hidden Dim:** 18 layers · `d_model = 512` · `FFN = 1,408` (SwiGLU)
  - **Attention:** 8 query heads, 2 KV heads (4:1 Grouped-Query Attention), head dim 64, RoPE ($\theta = 10,000$)
  - **Normalization & Embeddings:** RMSNorm ($\epsilon = 10^{-5}$) + QK-Norm · 8,192 byte-level BPE vocab (SentencePiece) · Weight-tied embeddings · 1,024 context length
- **Pretraining & Scaling Results:**
  - Trained from scratch on **1,000,341,504 tokens** (FineWeb-Edu 50%, Cosmopedia v2 25%, Python-Edu 12%, OpenWebMath 8%, TinyStories 5%) on a single RTX 4050 Laptop GPU (6 GB VRAM).
  - Dual **Muon** (quintic Newton-Schulz on 2D weights, `lr = 0.02`) + **AdamW** (1D vectors/norms/embeddings, `lr = 0.002`) optimizer stack, reaching ~`31.8k tokens/sec` with `torch.compile` and BF16 SDPA.
  - **Scaling Study (28.3M → 54.9M @ 1.0B tokens):** Validation loss improved `2.4570 → 2.3248` nats (`-12.4%` perplexity reduction: `11.67 → 10.22`; `0.936 → 0.885` bits-per-byte).
  - **SFT Alignment (10k multi-turn corpus):** `100.0%` clean `<|end|>` termination · `0.0%` repetition looping · `64.0%` held-out semantic accuracy (32/50).

### 5.2 Datasets

#### `ftpxain/hindi-24khz-synthetic-tts-10k` — Hindi Synthetic TTS Distillation Dataset
- **URL:** `https://huggingface.co/datasets/ftpxain/hindi-24khz-synthetic-tts-10k`
- **Task:** `text-to-speech` (Hindi / Devanagari)
- **License:** CC-BY-4.0
- **Highlights:**
  - **10,000 verified audio clips** (`9,500` train / `500` validation) totaling **11.46 hours** (`41,254.2 s`), stored as 24,000 Hz mono FLAC in Parquet (`1,006.4 MB`), silence-trimmed and peak-normalized to `-1 dBFS`.
  - Synthesized via **AI4Bharat IndicF5** with reference speaker conditioning from `ai4bharat/Rasa` (`male_01`: 4,996 clips, `female_01`: 5,004 clips) and text prompts from Mozilla Common Voice Hindi (4,038) and `ai4bharat/sangraha` (5,962).
  - Round-trip ASR verified with **`faster-whisper`** (`language="hi"`), achieving **mean CER `0.0404`** (filtered to `CER <= 0.12`).

### 5.3 Hugging Face Spaces

- **`ftpxain/nirnay-demo`** (`https://huggingface.co/spaces/ftpxain/nirnay-demo`) — Gradio interactive demo for `ftpxain/nirnay-0.5b` ("Nirnay - System One Decision Model").

---

## 6. Featured Portfolio Projects (Spatial Showcase & Case-Study Ready)

The 12 flagship builds below are structured and ordered specifically for the **3D Orbital Helix hero** and **Case-Study Dossier** defined in `prompt.md`. Each entry includes exact procedural card specifications (`Archetype`, `Accent`, `Ink`, `Card Headline`, `Visual Motif`), `Meta Line`, two numeric `Dossier Stats` formatted for animated count-up, concise case-study copy, and verified URLs.

| # | Project | Card Headline | Archetype | Accent | Ink | Meta Line | Stat 1 | Stat 2 | Visual Motif |
|---|---|---|---|---|---|---|---|---|---|
| 01 | **Nirnay** | `Sub-28ms / System One.` | `telemetry` | `#38BDF8` | `#06131F` | `AI/ML · PyTorch / LoRA · Apache 2.0` | `27.45 ms` (`In-dist latency`) | `8.97` (`S1MB 137-task avg`) | Calibration & latency distribution bars + option-projection diagram |
| 02 | **Vak** | `55M LLM / From Scratch.` | `telemetry` | `#818CF8` | `#090B1E` | `Foundational AI · PyTorch / Muon · Apache 2.0` | `54.9 M` (`Parameters`) | `10.22` (`Val PPL @ 1B tok`) | Scaling loss curve (`11.67 → 10.22`) + GQA/RoPE token matrix |
| 03 | **KNIGHT** | `Zero-Cloud / Local Agent.` | `schematic` | `#A78BFA` | `#120A24` | `AI Agents · FastAPI / LangGraph · Apache 2.0` | `384 d` (`ONNX memory vec`) | `0` (`Cloud telemetry`) | Loopback `127.0.0.1` hub, semantic memory nodes & NetGuard SSRF shield |
| 04 | **PITCH** | `Hold, Speak, / Paste Anywhere.` | `interface` | `#F59E0B` | `#1A1002` | `Desktop & Speech · Rust / Tauri v2 · MIT` | `17 MB` (`Local Whistle ASR`) | `2` (`ASR engines`) | Live audio waveform + `Ctrl + Win` keycap hook schematic |
| 05 | **MalwareDNA** | `Kernel Telemetry / Lineage Graph.` | `schematic` | `#EF4444` | `#FFF1F2` | `Cybersecurity · ETW-TI / Memgraph · Systems` | `3` (`Pipeline layers`) | `10` (`Risk score scale`) | Process lineage directed graph + YARA detection pulse |
| 06 | **Delve** | `Zero-Config / AST Health.` | `interface` | `#F97316` | `#1C0B02` | `Developer CLI · Rust / tree-sitter · MIT` | `100` (`Health score scale`) | `0` (`Config files needed`) | AST dependency graph + `0–100` circular health gauge |
| 07 | **LinkSentry** | `111 Signals / Against Phishing.` | `telemetry` | `#10B981` | `#021A12` | `Cybersecurity · scikit-learn / XGB · MIT` | `95.76 %` (`Full-mode accuracy`) | `111` (`URL features`) | ROC-AUC curve (`0.9913`) + feature category radar bars |
| 08 | **GitSafe** | `Block Secrets / Pre-Commit.` | `schematic` | `#14B8A6` | `#031917` | `DevSecOps CLI · Python / SARIF · MIT` | `<100 ms` (`Scan latency`) | `24` (`Built-in rules`) | Staged diff scanner lines + Shannon entropy threshold meter |
| 09 | **CryptLock** | `Streaming Vaults / & Steganography.` | `schematic` | `#06B6D4` | `#03161B` | `Cryptography · AES-256-GCM / Argon2id · CLI` | `256 bit` (`AES-GCM cipher`) | `4` (`Metadata spec v4`) | Cipher block lattice + steganographic carrier wave |
| 10 | **RE-Invoice** | `Offline Billing / At FTS5 Speed.` | `interface` | `#64748B` | `#F8FAFC` | `Desktop App · Rust / Tauri v2 / SQLite · App` | `2` (`Tauri + Electron`) | `100 %` (`Offline local-first`) | Crisp A4 invoice grid wireframe + FTS5 search bar |
| 11 | **Whisper** | `Ephemeral P2P / Zero Servers.` | `schematic` | `#EC4899` | `#FFF1F6` | `WebRTC / Crypto · Web Crypto / PeerJS · MIT` | `128 bit` (`Room secret`) | `250 KB` (`In-memory file cap`) | Dual-peer WebRTC tunnel + 4-word BIP39 SAS handshake ring |
| 12 | **30Day** | `Structured Sprints / Local-First.` | `interface` | `#3B82F6` | `#EFF6FF` | `Productivity · Tauri v2 / Rust / SQLite · MIT` | `30` (`Day sprint grid`) | `2` (`OS targets (Win/Linux)`) | 30-day activity contribution matrix + `Ctrl+K` palette bar |

---

### 01. Nirnay (निर्णय) — System One Decision Model
- **One-liner:** Non-autoregressive 0.5B decision model delivering calibrated probabilities in `<28 ms` via a single forward pass.
- **Case Study Copy:** Distilled from 655k teacher reasoning samples onto `Qwen2.5-0.5B`, Nirnay replaces slow token-by-token generation with direct hidden-state option projection for binary verification (`noul`), multi-class routing (`choice`), and ordinal scoring (`score`). Evaluated across all 137 tasks of S1MB English v1 on a single 6 GB laptop GPU.
- **Scope / Highlights:** `1.4 GB VRAM` · `0.0252 Brier Score` · Python inference engine + `/v1/systemone` HTTP server
- **Stack:** Python, PyTorch, Hugging Face Transformers, LoRA, BF16, FastAPI/HTTP, `uv`
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/Nirnay) · [HF Model](https://huggingface.co/ftpxain/nirnay-0.5b) · [Live Demo](https://huggingface.co/spaces/ftpxain/nirnay-demo)

### 02. Vak — 55M LLM Trained From Scratch
- **One-liner:** 54.9M-parameter LLaMA-style decoder LLM pretrained from scratch on 1.0B tokens on a single 6 GB laptop GPU.
- **Case Study Copy:** Built end-to-end from a custom 8,192-vocab SentencePiece tokenizer and 1.0B-token corpus mixture to a modern transformer stack (RoPE, SwiGLU, 4:1 GQA, RMSNorm + QK-Norm, weight tying). Dual Muon + AdamW optimization reached `~31.8k tok/s` with a controlled `28.3M → 54.9M` scaling study.
- **Scope / Highlights:** `1.0B training tokens` · `31.8k tok/s` · `100% clean SFT termination` · `6 GB RTX 4050`
- **Stack:** Python, PyTorch, CUDA, SentencePiece, Muon + AdamW, `lm-evaluation-harness`
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/Vak) · [HF Model](https://huggingface.co/ftpxain/vak)

### 03. KNIGHT — Local-First Autonomous AI Agent
- **One-liner:** Single-user, local-first autonomous AI assistant with zero cloud telemetry, semantic memory, voice input, and SSRF defense.
- **Case Study Copy:** Runs exclusively over loopback (`127.0.0.1`), uniting a FastAPI backend, LangGraph orchestration (`LoopGuard`, citation collector, compaction), `llama.cpp` with VRAM fit checks, FastEmbed ONNX semantic memory (`bge-small-en-v1.5`), and on-device Whistle ASR behind strict CSP and DNS/redirect SSRF defense.
- **Scope / Highlights:** Loopback-only binding · NetGuard SSRF defense · SHA-256 vendored frontend · Log secret redaction
- **Stack:** Python 3.12, FastAPI, LangGraph, `llama.cpp`, SQLite, FastEmbed (ONNX), Whistle ASR, Vanilla JS/CSS
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/KNIGHT)

### 04. PITCH — Windows Push-to-Talk Dictation App
- **One-liner:** System-wide Windows push-to-talk dictation (hold `Ctrl+Win`, speak, release to paste anywhere) with local & cloud ASR.
- **Case Study Copy:** Native Windows utility driven by a low-level keyboard hook that never swallows keys or triggers the Start menu. Pairs on-device Whistle (~17 MB) via Cactus Needle and Groq Whisper fallback with opt-in local S1-mini (`llama.cpp`) grammar polish, voice commands, and clipboard restoration.
- **Scope / Highlights:** Low-level Windows hook · Voice commands · Custom dictionary/snippets · NSIS installer
- **Stack:** Rust, Tauri v2, Whistle (Cactus Needle), `llama.cpp`, Groq Whisper API, `cpal`, Vanilla JS
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/Pitch) · [Releases](https://github.com/Ronak-jain-afk/Pitch/releases/latest) · [Landing Page Live](https://pitchup-ebon.vercel.app)

### 05. MalwareDNA — Behavioral Malware Intelligence Platform
- **One-liner:** Real-time behavioral malware analysis combining Windows ETW-TI kernel telemetry, Redpanda streaming, and Memgraph lineage graphs.
- **Case Study Copy:** Three-layer telemetry pipeline: a C#/.NET 9 guest sensor capturing ETW-TI + YARA/SHA256 in isolated sandboxes, a Redpanda + Python processor reconstructing execution lineage in Memgraph to flag Process Hollowing and DLL Sideloading, and a FastAPI + Cytoscape.js War Room UI.
- **Scope / Highlights:** ETW-TI kernel telemetry · Memgraph lineage detection · Cytoscape.js War Room (`0–10` risk score)
- **Stack:** Python, C# / .NET 9, ETW-TI, Redpanda, Memgraph, FastAPI, Cytoscape.js, YARA, Docker
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/MalwareDNA)

### 06. Delve (`@glimpsecode/cli`) — High-Performance JS/TS Static Analysis CLI
- **One-liner:** Zero-config Rust static analysis CLI for JavaScript/TypeScript using `tree-sitter` ASTs.
- **Case Study Copy:** Traces dead code via import dependency graphs, flags oversized functions using cyclomatic complexity scoring, finds duplicate blocks with normalized 6–15 token sliding-window hashing, and spots AST anti-patterns without regex—emitting a weighted `0–100` health score with `--json` CI output.
- **Scope / Highlights:** `npm: @glimpsecode/cli` · Import graph dead-code detection · `--json` CI mode
- **Stack:** Rust, `tree-sitter`, CLI, npm (`@glimpsecode/cli`)
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/Delve)

### 07. LinkSentry — ML Phishing URL Detector
- **One-liner:** Machine learning phishing URL detection CLI, Python library, and Streamlit dashboard trained on 57k+ URLs.
- **Case Study Copy:** Extracts 111 features across 7 structural and lexical categories plus optional SSRF-protected DNS, WHOIS, SSL, and redirect inspection. Supports RandomForest, XGBoost, and LightGBM with batch CSV export, watch mode, and explainable feature importance (`0.9913` ROC-AUC).
- **Scope / Highlights:** `0.9913` ROC-AUC · `90.85%` Basic mode · `pip install linksentry` · Live Streamlit UI
- **Stack:** Python, scikit-learn, XGBoost, LightGBM, Streamlit, CLI
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/linksentry) · [Live Streamlit App](https://linksentry.streamlit.app)

### 08. GitSafe — Pre-Commit Secret Scanner
- **One-liner:** Sub-100ms pre-commit hook and CI secret scanner blocking credentials and high-entropy leaks before commit.
- **Case Study Copy:** Audits staged Git diffs and CI pull-request ranges against 24 built-in secret rules (AWS, GitHub, Stripe, Slack, JWTs, private keys, DB URIs), Shannon entropy thresholds, and custom YAML policies, exporting Rich terminal reports, JSON, or SARIF for GitHub Actions and GitLab CI.
- **Scope / Highlights:** Staged diff + CI PR range scans · `#gitsafe-ignore` audit · SARIF/JSON/Rich output
- **Stack:** Python, Git Hooks, SARIF, YAML, Rich, PyPI (`gitsafe-scan`)
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/GitSafe)

### 09. CryptLock (v3.0) — Authenticated Encryption & Steganography CLI
- **One-liner:** Streaming file/directory encryption CLI using AES-256-GCM and Argon2id with hidden image vaults and self-destruct mode.
- **Case Study Copy:** Protects multi-terabyte files and directories through true streaming AES-256-GCM encryption and memory-hard Argon2id key derivation. Stores encrypted v4 metadata (filenames, timestamps, notes), supports in-place encryption, embeds steganographic vaults in images, and offers single-read self-destruct vaults.
- **Scope / Highlights:** True streaming I/O · Steganographic image vaults · Single-decryption self-destruct mode
- **Stack:** Python, AES-256-GCM, Argon2id, Rich CLI
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/cryptlock)

### 10. RE-Invoice — Local-First Billing & Inventory Desktop App
- **One-liner:** Fully offline billing, inventory, and A4/A5 PDF invoicing desktop app powered by Tauri v2, React, and SQLite FTS5.
- **Case Study Copy:** Engineered for retail and electrical businesses with zero server dependency. Delivers hierarchical inventory (`Product → Brand → Sub-model`), instant Rust `rusqlite` FTS5 search, multi-brand cart switching, full database backup/restore, A4/A5 PDF printing, and a parallel Electron `node:sqlite` port.
- **Scope / Highlights:** Zero backend · SQLite FTS5 search · A4/A5 `@react-pdf/renderer` · Live landing page
- **Stack:** Rust, Tauri v2, React 18, TypeScript, Vite, SQLite (FTS5), `@react-pdf/renderer`
- **Links:** [GitHub (Tauri)](https://github.com/Ronak-jain-afk/RE-Invoice) · [GitHub (Electron Port)](https://github.com/Ronak-jain-afk/RE-Invoice-Electron) · [Landing Page Live](https://reinvoice-eight.vercel.app/)

### 11. Whisper — Zero-Server Browser-to-Browser E2EE Chat
- **One-liner:** Ephemeral peer-to-peer encrypted browser chat over WebRTC with SAS MITM verification and AES-256-GCM.
- **Case Study Copy:** Connects two browsers directly via PeerJS signaling and WebRTC DataChannels with nothing persisted on any server. Generates a QR-shareable 128-bit room secret, verifies DTLS fingerprints with a 4-word BIP39 Short Authentication String (SAS) against MITM, and encrypts messages and files via PBKDF2 + AES-256-GCM.
- **Scope / Highlights:** DTLS BIP39 SAS verification · QR room pairing · Zero server storage
- **Stack:** TypeScript, WebRTC, PeerJS, Web Crypto API (AES-256-GCM, PBKDF2), BIP39 SAS, Cloudflare Pages
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/Whisper)

### 12. 30Day — Local-First Learning & Timetable Tracker
- **One-liner:** Offline Tauri v2 + SQLite desktop app turning structured 30-day timetables into interactive task plans with streaks and activity graphs.
- **Case Study Copy:** Combines strict timetable syntax parsing and validation with a built-in AI-prompt generator for importing plans, multi-plan management, daily reminders, a `Ctrl+K` command palette, lossless JSON backup/export, and signed GitHub Releases auto-updating across Windows and Linux.
- **Scope / Highlights:** `Ctrl+K` command palette · Signed auto-updater · Vitest suite · Win & Linux CI
- **Stack:** Tauri v2, Rust, React, TypeScript, SQLite, Vitest
- **Links:** [GitHub](https://github.com/Ronak-jain-afk/30Day) · [Releases](https://github.com/Ronak-jain-afk/30Day/releases)

---

## 7. Complete Public GitHub Repository Directory (All 44 Public Repos)

Organized by domain so the developer can build a filterable "All Projects / Archive" section or pick additional showcase items.

### A. AI, Machine Learning, Speech & Computer Vision
| Project | Description | Stack | Link |
| --- | --- | --- | --- |
| **Nirnay** | Non-autoregressive System-1 decision model (`<28 ms`, S1MB 8.97) | Python, PyTorch, Qwen2.5-0.5B | [Repo](https://github.com/Ronak-jain-afk/Nirnay) |
| **Vak** | 54.9M param decoder LLM trained from scratch on 1.0B tokens | Python, PyTorch, CUDA, Muon | [Repo](https://github.com/Ronak-jain-afk/Vak) |
| **KNIGHT** | Local-first autonomous AI agent with LangGraph, FastEmbed & Whistle ASR | Python, FastAPI, LangGraph, llama.cpp | [Repo](https://github.com/Ronak-jain-afk/KNIGHT) |
| **Auto-Agent** | Sandboxed autonomous CLI coding assistant (Ollama, llama.cpp, Gemini, OpenAI, Claude, OpenRouter) | Python | [Repo](https://github.com/Ronak-jain-afk/Auto-Agent) |
| **reality-check** | OpenCode plugin & skill (`@ronak-jain-afk/reality-check`) that verifies agent claims against repo files/symbols/manifests | TypeScript, Python | [Repo](https://github.com/Ronak-jain-afk/reality-check) |
| **Speech-to-text** | Two-stage fine-tuned Wav2Vec2-base ASR on LibriSpeech clean-100 (`8.75%` WER on dev-clean, CLI + GUI) | Python, PyTorch, Transformers, `torchaudio` | [Repo](https://github.com/Ronak-jain-afk/Speech-to-text) |
| **emotion-recognition** | Real-time 7-class facial emotion recognition using a 4-block CNN (~66% val acc on FER2013) + OpenCV Haar Cascade | Python, TensorFlow/Keras, OpenCV | [Repo](https://github.com/Ronak-jain-afk/emotion-recognition) |
| **smartboard** | Air-drawing virtual whiteboard with MediaPipe hand-gesture recognition (draw, erase, shapes, undo/redo) | Python, OpenCV, MediaPipe | [Repo](https://github.com/Ronak-jain-afk/smartboard) |
| **Farooq-Chat-LLM** | TinyGPT (2M–30M param GPT-2 style LM) pipeline for training a local chatbot on exported WhatsApp chats | Python, PyTorch, SentencePiece | [Repo](https://github.com/Ronak-jain-afk/Farooq-Chat-LLM) |

### B. Cybersecurity, Privacy & Sandboxing
| Project | Description | Stack | Link |
| --- | --- | --- | --- |
| **linksentry** | ML phishing URL detector (111 features, RF/XGB/LGB, 95.76% acc, CLI + Streamlit UI) | Python, scikit-learn, Streamlit | [Repo](https://github.com/Ronak-jain-afk/linksentry) |
| **GitSafe** | Pre-commit & CI secret scanner (24 rules, entropy check, SARIF) | Python, Git, YAML, Rich | [Repo](https://github.com/Ronak-jain-afk/GitSafe) |
| **cryptlock** | File/directory encryption CLI (AES-256-GCM, Argon2id, steganography, self-destruct) | Python, Cryptography, Rich | [Repo](https://github.com/Ronak-jain-afk/cryptlock) |
| **SafeBox** | Docker-backed script sandboxing CLI with auto runtime detection & CPU/RAM/PID/timeout limits | Python, Docker SDK, Typer, Rich | [Repo](https://github.com/Ronak-jain-afk/SafeBox) |
| **SIDB** | Shadow IT Discovery Bot — EASM platform using Shodan/port scanning & risk scoring (hackathon project) | Python, FastAPI, Shodan, Chart.js | [Repo](https://github.com/Ronak-jain-afk/SIDB) |
| **MalwareDNA** | Behavioral malware telemetry platform (ETW-TI, Redpanda, Memgraph, Cytoscape.js) | Python, C# (.NET 9), FastAPI, Docker | [Repo](https://github.com/Ronak-jain-afk/MalwareDNA) |
| **Whisper** | Ephemeral WebRTC browser-to-browser E2EE chat with 4-word BIP39 SAS MITM verification | TypeScript, WebRTC, AES-256-GCM | [Repo](https://github.com/Ronak-jain-afk/Whisper) |
| **Permcheck** | Android privacy app scanning installed apps & categorizing dangerous permissions by risk (MVVM + Room) | Java, Android SDK, Material 3, Room | [Repo](https://github.com/Ronak-jain-afk/Permcheck) |

### C. Native Desktop, CLIs, Games & Systems
| Project | Description | Stack | Link |
| --- | --- | --- | --- |
| **Pitch** | Windows push-to-talk dictation (`Ctrl+Win`) with local Whistle + Groq fallback & local S1-mini polish | Rust, Tauri v2, `llama.cpp`, `cpal` | [Repo](https://github.com/Ronak-jain-afk/Pitch) |
| **RE-Invoice** | Offline billing, inventory & A4/A5 PDF invoicing desktop app | Rust, Tauri v2, React 18, SQLite FTS5 | [Repo](https://github.com/Ronak-jain-afk/RE-Invoice) |
| **RE-Invoice-Electron** | Electron + `node:sqlite` port of RE-Invoice with typed `contextBridge` IPC & smoke tests | TypeScript, Electron, React, `node:sqlite` | [Repo](https://github.com/Ronak-jain-afk/RE-Invoice-Electron) |
| **Delve** | Zero-config JS/TS static analysis CLI (`@glimpsecode/cli`) for dead code, complexity, duplicates & health score | Rust, `tree-sitter` | [Repo](https://github.com/Ronak-jain-afk/Delve) |
| **30Day** | Local-first 30-day learning timetable tracker with streaks, activity graph & auto-updates | TypeScript, Tauri v2, Rust, React, SQLite | [Repo](https://github.com/Ronak-jain-afk/30Day) |
| **muwon** | Artwork-first desktop music player with restrained dark/ember design system | TypeScript, SolidJS, Tauri v2, Rust, Tailwind | [Repo](https://github.com/Ronak-jain-afk/muwon) |
| **palette** | Mood-driven terminal color palette generator & interactive TUI with CSS/JSON/YAML/Hex export | Go | [Repo](https://github.com/Ronak-jain-afk/palette) |
| **sendmail-cli** | Terminal CLI for sending plain or HTML emails via an n8n webhook workflow | Python | [Repo](https://github.com/Ronak-jain-afk/sendmail-cli) |
| **maze-labyrinth** | Top-down action maze game with 3 heroes, parry/dash abilities, traps, power-ups & Level 5+ boss fights | GDScript, Godot 4.7 | [Repo](https://github.com/Ronak-jain-afk/maze-labyrinth) |
| **MyChess** | Python chess application | Python | [Repo](https://github.com/Ronak-jain-afk/MyChess) |

### D. Full-Stack Web Apps, Landing Pages & Design Demos
| Project | Description | Stack | Live / Repo |
| --- | --- | --- | --- |
| **portfolio** (`axisstudio`) | Interactive studio/portfolio site built with Next.js 16, Three.js (`@react-three/fiber`/`drei`), GSAP & Lenis | TypeScript, Next.js 16, Three.js, GSAP | [Live](https://axisstudio-navy.vercel.app) · [Repo](https://github.com/Ronak-jain-afk/portfolio) |
| **pitch-lp** | Product landing page for the PITCH Windows dictation app | TypeScript, React 19, Vite, Tailwind | [Live](https://pitchup-ebon.vercel.app) · [Repo](https://github.com/Ronak-jain-afk/pitch-lp) |
| **REI-landingpage** | Product landing page for RE-Invoice | TypeScript, Next.js 16, shadcn/ui, Tailwind | [Live](https://reinvoice-eight.vercel.app) · [Repo](https://github.com/Ronak-jain-afk/REI-landingpage) |
| **miniproject2** | Full-stack MERN Attendance Management System (RBAC, 14 API modules, JWT rotation, analytics, PDF/CSV/Excel reports) | TypeScript, React, Express, MongoDB, Docker | [Repo](https://github.com/Ronak-jain-afk/miniproject2) |
| **demo-cafe** (`BrewLeaf`) | Demo web experience for a cafe brand | TypeScript, Next.js 16, Motion, Zod, shadcn/ui | [Live](https://brewleaf.vercel.app) · [Repo](https://github.com/Ronak-jain-afk/demo-cafe) |
| **demo-interior** (`Atelier Verde`) | Demo web experience for an interior design studio | TypeScript, Next.js 16, GSAP, Framer Motion, Lenis | [Live](https://atelierverde.vercel.app) · [Repo](https://github.com/Ronak-jain-afk/demo-interior) |
| **demo-dentist** (`Clarity Dental`) | Demo web experience for a dental clinic | TypeScript, Next.js 16, Framer Motion, Lenis, shadcn | [Live](https://claritydental-alpha.vercel.app) · [Repo](https://github.com/Ronak-jain-afk/demo-dentist) |
| **RonaksPortfolio** | Claymorphic single-page personal portfolio built with semantic HTML/CSS/JS | HTML, CSS, Vanilla JS | [Live](https://ronak-jain-afk.github.io/RonaksPortfolio/) · [Repo](https://github.com/Ronak-jain-afk/RonaksPortfolio) |
| **TODO-cllg-project-** | College project to-do list web app | TypeScript | [Live](https://todo-list-navy-seven-20.vercel.app/) · [Repo](https://github.com/Ronak-jain-afk/TODO-cllg-project-) |

### E. Early / Learning / Forks / Profile Config
| Project | Notes | Language | Link |
| --- | --- | --- | --- |
| **Ronak-jain-afk** | GitHub profile README repository | Markdown | [Repo](https://github.com/Ronak-jain-afk/Ronak-jain-afk) |
| **TextMaster** | JavaScript text utility project | JavaScript | [Repo](https://github.com/Ronak-jain-afk/TextMaster) |
| **Calculator-first_project-** | First JavaScript calculator project | JavaScript | [Repo](https://github.com/Ronak-jain-afk/Calculator-first_project-) |
| **Portfolio_try** | Early CSS portfolio experiment | CSS | [Repo](https://github.com/Ronak-jain-afk/Portfolio_try) |
| **weather-chatbot** | Early CSS/web weather chatbot (July 2025) | CSS | [Repo](https://github.com/Ronak-jain-afk/weather-chatbot) |
| **Maison-du-pain** | Forked HTML project | HTML | [Repo](https://github.com/Ronak-jain-afk/Maison-du-pain) |
| **Disaster-management** | Forked TypeScript project | TypeScript | [Repo](https://github.com/Ronak-jain-afk/Disaster-management) |

*(Note: 4 private GitHub repositories exist on the account and are intentionally excluded from this public portfolio specification.)*

---

## 8. Published Packages & Live Deployments Registry

| Type | Name / Product | Identifier / URL |
| --- | --- | --- |
| **Hugging Face Model** | Nirnay-0.5B | `https://huggingface.co/ftpxain/nirnay-0.5b` |
| **Hugging Face Model** | Vak (54.9M / 28.3M) | `https://huggingface.co/ftpxain/vak` |
| **Hugging Face Dataset** | Hindi 24kHz Synthetic TTS 10k | `https://huggingface.co/datasets/ftpxain/hindi-24khz-synthetic-tts-10k` |
| **Hugging Face Space** | Nirnay Gradio Demo | `https://huggingface.co/spaces/ftpxain/nirnay-demo` |
| **Streamlit App** | LinkSentry Phishing Detector | `https://linksentry.streamlit.app` |
| **npm Package** | Delve CLI | `@glimpsecode/cli` |
| **npm / OpenCode Plugin** | reality-check | `@ronak-jain-afk/reality-check` |
| **PyPI Package** | LinkSentry | `pip install linksentry` |
| **PyPI Package** | GitSafe (legacy) | `pip install gitsafe-scan` |
| **PyPI Package** | SendMail CLI | `pip install sendmail-cli` |
| **Go Module** | Palette | `go install github.com/Ronak-jain-afk/palette@latest` |
| **Vercel Live Sites** | Pitch LP, RE-Invoice LP, AxisStudio, BrewLeaf, Atelier Verde, Clarity Dental, Todo App | See Section 7D URLs |

---

## 9. Spatial Portfolio Architecture Mapping (For `prompt.md`)

Rather than a conventional vertical scroll page, this profile maps directly onto the **scroll-pinned 3D WebGL spatial showcase** specified in `prompt.md`:

1. **Pinned 3D Orbital Stage & Caption Block**
   - Displays the **12 Featured Projects (Section 6)** along an asymmetric 3D orbital helix converging toward a luminous compute core, keeping the bottom-left caption area clear.
   - Caption Block tracks the active card with a rolling monospace counter (`01 / 12`), meta line (`Category · Primary Stack · License`), and large project display title.
2. **Case-Study Dossier (Shared-Element Card Flight)**
   - Clicking any card uncurves and flies it smoothly into the left viewport frame while the right dossier reveals `One-liner`, `Case Study Copy`, two animated count-up `Dossier Stats`, `Scope / Highlights`, `Stack`, and live external buttons (`GitHub`, `Hugging Face`, `Live Demo`, `Releases`).
3. **Top Bar Glass Controls & Overlays (Integrating Sections 1–5, 7, 8)**
   - **Wordmark & Tagline:** `Ronak Jain` · `AI/ML Systems · Cybersecurity · BCA '27`
   - **Theme Toggle:** Switches between **Obsidian Lab** (dark) and **Blueprint Paper** (light) palettes.
   - **Profile Drawer:** Exposes **Section 1** (Identity, Avatar, Aditya Degree College / Rajahmundry), **Section 2** (Short & Medium Bio, Currently Exploring), **Section 3 & 4** (Core Domains, Tech Stack matrix, RTX 4050 6 GB training hardware), **Section 5** (`ftpxain/nirnay-0.5b`, `ftpxain/vak`, `ftpxain/hindi-24khz-synthetic-tts-10k`, `ftpxain/nirnay-demo`), and **Section 8** (Published Packages).
   - **Index & Archive Drawer (`12 / 44`):** Features two tabs — **`Featured (12)`** (hovering scrolls the 3D helix; clicking launches the dossier) and **`All Repos (44)`** (filterable by `All`, `AI & ML`, `Security`, `Desktop & CLIs`, `Web & Demos` from **Section 7**).
   - **Contact Pop-up:** Shows Ronak's motto (*"Building today for a more secure tomorrow."*), one-click clipboard copy for `ronakjain4448@gmail.com` with live announcement, and links to GitHub, Hugging Face, LinkedIn, X (`@__ronakjain_`), and Instagram (`@__ronak.jain_`).

### Optional Fields to Confirm Manually
If expanding into a formal CV/timeline view inside the Profile Drawer, confirm directly with Ronak:
- Any internships, freelance engagements, or hackathons (beyond `SIDB`, noted as a hackathon project in its README)
- Certifications or notable academic coursework highlights
