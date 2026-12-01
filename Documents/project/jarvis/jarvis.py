"""
J.A.R.V.I.S. — Neural RAG & Document Intelligence HUD
- User messages strictly aligned RIGHT
- AI replies strictly aligned LEFT
- Multi-document upload (PDF, DOCX, TXT, CSV, XLSX) -> Backend RAG hook
- Working API Key & Delete History in Sidebar
- Dual Dark HUD / Light Lab themes

Run:
    streamlit run app.py
"""

import os
import time
import requests
import streamlit as st

st.set_page_config(
    page_title="J.A.R.V.I.S. — Neural RAG Interface",
    page_icon="💠",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ----------------------------------------------------------------------------
# Session State Initialization
# ----------------------------------------------------------------------------
st.session_state.setdefault("messages", [])
st.session_state.setdefault("pending", None)
st.session_state.setdefault("theme_mode", "Dark HUD")
st.session_state.setdefault("api_key", os.getenv("OPENAI_API_KEY", "") or os.getenv("GEMINI_API_KEY", ""))
st.session_state.setdefault("uploaded_doc_name", None)
st.session_state.setdefault("uploaded_doc_bytes", None)
st.session_state.setdefault("doc_indexed", False)


# ----------------------------------------------------------------------------
# Backend RAG Hooks (Connect your FastAPI / LangChain / LLM backend here)
# ----------------------------------------------------------------------------
def index_document_in_backend(file_name: str, file_bytes: bytes, api_key: str) -> dict:
    # --- EXAMPLE: Send uploaded PDF/DOCX/CSV to your RAG ingestion API ---
    # files = {"file": (file_name, file_bytes)}
    # headers = {"Authorization": f"Bearer {api_key}"}
    # res = requests.post("http://localhost:8000/ingest", files=files, headers=headers, timeout=60)
    # res.raise_for_status()
    # return res.json()

    time.sleep(0.6)
    size_kb = round(len(file_bytes) / 1024, 1)
    return {
        "status": "indexed",
        "chunks": max(1, int(size_kb // 2)),
        "message": f"Document **{file_name}** ({size_kb} KB) ingested into RAG memory.",
    }


def get_rag_answer(question: str, history: list[dict], api_key: str, doc_name: str | None) -> dict:
    if not api_key.strip():
        return {
            "text": "⚠️ **API Key Missing:** Please enter your API key in the left sidebar under **Neural Core Credentials** to activate live RAG responses.",
            "sources": [],
        }

    # --- EXAMPLE: Query your FastAPI RAG Backend ---
    # payload = {"query": question, "document": doc_name, "history": history[-6:]}
    # headers = {"Authorization": f"Bearer {api_key}"}
    # res = requests.post("http://localhost:8000/chat", json=payload, headers=headers, timeout=60)
    # res.raise_for_status()
    # data = res.json()
    # return {"text": data["answer"], "sources": data.get("sources", [])}

    if doc_name:
        return {
            "text": (
                f"Analyzed **{doc_name}** for your query: *\"{question}\"*.\n\n"
                "Connect your `/chat` endpoint inside `get_rag_answer()` to return live vector-retrieved responses."
            ),
            "sources": [f"{doc_name} — Relevant Chunk #1", f"{doc_name} — Relevant Chunk #3"],
        }

    return {
        "text": (
            f"Received: *\"{question}\"*. API key verified (`{api_key[:4]}••••`).\n\n"
            "Attach a **PDF, DOCX, TXT, CSV, or XLSX** via **+** below to query your documents."
        ),
        "sources": ["J.A.R.V.I.S. Base Core"],
    }


# ----------------------------------------------------------------------------
# Sidebar Controls
# ----------------------------------------------------------------------------
with st.sidebar:
    st.markdown(
        """
        <div style="display:flex; align-items:center; justify-content:space-between; padding-bottom:10px; border-bottom:1px solid rgba(56,189,248,0.28); margin-bottom:14px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:22px;">💠</span>
            <span style="font-family:'Orbitron',sans-serif; font-weight:700; font-size:15px; letter-spacing:0.14em;">STARK HUD</span>
          </div>
          <span style="font-size:10px; font-weight:700; padding:2px 8px; border-radius:4px; border:1px solid #38BDF8; color:#38BDF8;">RAG v2.5</span>
        </div>
        """,
        unsafe_allow_html=True,
    )

    theme_choice = st.radio(
        "Interface Theme",
        ["Dark HUD", "Light Lab", "Auto"],
        horizontal=True,
        key="theme_mode",
    )

    st.divider()

    st.markdown(
        "<span style='font-family:Orbitron,sans-serif; font-size:11px; letter-spacing:0.1em; font-weight:700;'>NEURAL CORE CREDENTIALS</span>",
        unsafe_allow_html=True,
    )
    api_key_input = st.text_input(
        "API Key",
        value=st.session_state.api_key,
        type="password",
        placeholder="sk-... or AIza...",
    )
    st.session_state.api_key = api_key_input

    if st.session_state.api_key.strip():
        st.markdown(
            "<div style='font-size:12px; color:#10B981; font-weight:600; margin-top:-6px; margin-bottom:10px;'>● API Key Active</div>",
            unsafe_allow_html=True,
        )
    else:
        st.markdown(
            "<div style='font-size:12px; color:#F59E0B; font-weight:600; margin-top:-6px; margin-bottom:10px;'>▲ Enter API Key</div>",
            unsafe_allow_html=True,
        )

    st.divider()

    st.markdown(
        "<span style='font-family:Orbitron,sans-serif; font-size:11px; letter-spacing:0.1em; font-weight:700;'>KNOWLEDGE BASE</span>",
        unsafe_allow_html=True,
    )
    if st.session_state.uploaded_doc_name:
        st.success(f"📄 Indexed: **{st.session_state.uploaded_doc_name}**")
        if st.button("✖ Remove Document", use_container_width=True):
            st.session_state.uploaded_doc_name = None
            st.session_state.uploaded_doc_bytes = None
            st.session_state.doc_indexed = False
            st.rerun()
    else:
        st.caption("No document attached. Click **+** in the chat box below to upload a PDF, DOCX, TXT, or CSV.")

    st.divider()

    st.markdown(
        "<span style='font-family:Orbitron,sans-serif; font-size:11px; letter-spacing:0.1em; font-weight:700;'>SESSION CONTROLS</span>",
        unsafe_allow_html=True,
    )
    if st.button("🗑️ Delete Chat History", type="primary", use_container_width=True):
        st.session_state.messages = []
        st.toast("Chat history deleted.", icon="🗑️")
        st.rerun()

    if st.session_state.messages:
        transcript = "\n\n".join(
            f"{'USER' if m['role'] == 'user' else 'J.A.R.V.I.S.'}: {m['content']}"
            for m in st.session_state.messages
        )
        st.download_button(
            "📥 Export Transcript",
            transcript,
            "jarvis_chat_log.txt",
            use_container_width=True,
        )


# ----------------------------------------------------------------------------
# Adaptive Theme Tokens + Strict Opposite-Side Alignment CSS
# ----------------------------------------------------------------------------
LIGHT_TOKENS = """
  --bg-canvas: #EEF3F9;
  --bg-pattern: radial-gradient(circle at 15% 15%, rgba(14, 165, 233, 0.14) 0%, transparent 45%),
                radial-gradient(circle at 85% 85%, rgba(99, 102, 241, 0.12) 0%, transparent 45%),
                linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%);
  --sidebar-bg: #E2E8F0;
  --surface: rgba(255, 255, 255, 0.92);
  --ai-bubble-bg: #FFFFFF;
  --ai-bubble-border: rgba(14, 165, 233, 0.42);
  --ai-bubble-ink: #0F172A;
  --user-bubble-bg: linear-gradient(135deg, #0284C7 0%, #1D4ED8 100%);
  --user-bubble-border: #0284C7;
  --user-bubble-ink: #FFFFFF;
  --ink: #0F172A;
  --muted: #475569;
  --accent: #0284C7;
  --accent-glow: rgba(2, 132, 199, 0.22);
  --amber: #D97706;
  --input-bg: rgba(255, 255, 255, 0.96);
  --shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
"""

DARK_TOKENS = """
  --bg-canvas: #050811;
  --bg-pattern: radial-gradient(circle at 20% 10%, rgba(14, 165, 233, 0.18) 0%, transparent 45%),
                radial-gradient(circle at 85% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 45%),
                radial-gradient(circle at 50% 50%, #091122 0%, #03060D 100%);
  --sidebar-bg: #070C18;
  --surface: rgba(13, 22, 40, 0.85);
  --ai-bubble-bg: rgba(15, 27, 50, 0.95);
  --ai-bubble-border: rgba(56, 189, 248, 0.4);
  --ai-bubble-ink: #F1F5F9;
  --user-bubble-bg: linear-gradient(135deg, #D97706 0%, #B45309 100%);
  --user-bubble-border: #FBBF24;
  --user-bubble-ink: #FFFFFF;
  --ink: #F1F5F9;
  --muted: #94A3B8;
  --accent: #38BDF8;
  --accent-glow: rgba(56, 189, 248, 0.32);
  --amber: #FBBF24;
  --input-bg: rgba(10, 18, 34, 0.95);
  --shadow: 0 12px 34px rgba(0, 0, 0, 0.65);
"""

if theme_choice == "Light Lab":
    active_theme = f":root {{ {LIGHT_TOKENS} }}"
elif theme_choice == "Dark HUD":
    active_theme = f":root {{ {DARK_TOKENS} }}"
else:
    active_theme = f"""
    :root {{ {LIGHT_TOKENS} }}
    @media (prefers-color-scheme: dark) {{
      :root {{ {DARK_TOKENS} }}
    }}
    """

st.markdown(
    f"""
<style>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800&family=Rajdhani:wght@600;700&family=Inter:wght@400;500;600&display=swap');

{active_theme}

/* Global Background */
html, body, [data-testid="stApp"] {{
  font-family: 'Inter', sans-serif !important;
  color: var(--ink) !important;
  background-color: var(--bg-canvas) !important;
  background-image: var(--bg-pattern) !important;
  background-attachment: fixed !important;
}}
[data-testid="stApp"] p, [data-testid="stApp"] li, [data-testid="stApp"] label,
[data-testid="stApp"] span, [data-testid="stApp"] summary {{
  color: var(--ink) !important;
}}
[data-testid="stCaptionContainer"] p {{
  color: var(--muted) !important;
}}
h1, h2, h3 {{
  font-family: 'Orbitron', sans-serif !important;
  color: var(--ink) !important;
}}

[data-testid="stHeader"] {{ background: transparent !important; }}
[data-testid="stBottom"] {{ background: transparent !important; }}
[data-testid="stBottom"] > div {{
  background: linear-gradient(180deg, transparent 0%, var(--bg-canvas) 45%) !important;
  padding-top: 0.8rem !important;
}}
.block-container {{
  max-width: 920px;
  padding-top: 1.4rem;
  padding-bottom: 8.5rem;
}}

/* Sidebar */
[data-testid="stSidebar"] {{
  background: var(--sidebar-bg) !important;
  border-right: 1px solid var(--ai-bubble-border) !important;
}}
[data-testid="stSidebar"] input {{
  background: var(--input-bg) !important;
  color: var(--ink) !important;
  border: 1px solid var(--ai-bubble-border) !important;
}}
[data-testid="stSidebar"] .stButton > button[kind="primary"] {{
  background: linear-gradient(135deg, #EF4444 0%, #B91C1C 100%) !important;
  border: 1px solid rgba(248, 113, 113, 0.5) !important;
  border-radius: 10px !important;
}}
[data-testid="stSidebar"] .stButton > button[kind="primary"] p {{
  color: #FFFFFF !important;
  font-weight: 600 !important;
}}

/* Top Banner */
.jarvis-banner {{
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.95rem 1.4rem;
  margin-bottom: 1.5rem;
  background: var(--surface);
  border: 1px solid var(--ai-bubble-border);
  border-radius: 16px;
  backdrop-filter: blur(16px);
  box-shadow: var(--shadow);
}}
.arc-core-mini {{
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2.5px dashed var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 16px var(--accent-glow);
  animation: spinCore 10s linear infinite;
}}
.arc-core-dot {{
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: radial-gradient(circle, #FFFFFF 15%, var(--accent) 80%);
  box-shadow: 0 0 12px var(--accent);
}}
@keyframes spinCore {{ 100% {{ transform: rotate(360deg); }} }}

/* ============================================================================
   OPPOSITE-SIDE CHAT BUBBLES (Compatible with Streamlit 1.43+ & 1.50+)
   - AI ASSISTANT OUTPUT -> LEFT SIDE
   - USER QUERY          -> RIGHT SIDE
   ============================================================================ */

/* Force parent container to allow left/right block positioning */
[data-testid="stChatMessage"] {{
  width: fit-content !important;
  max-width: 76% !important;
  min-width: 140px !important;
  padding: 0.9rem 1.15rem !important;
  margin-bottom: 1rem !important;
  display: flex !important;
  align-items: flex-start !important;
  gap: 12px !important;
  box-shadow: var(--shadow) !important;
  backdrop-filter: blur(14px) !important;
  animation: msgPop 0.22s ease-out;
}}
@keyframes msgPop {{
  from {{ opacity: 0; transform: translateY(6px); }}
  to {{ opacity: 1; transform: translateY(0); }}
}}

/* LEFT SIDE: AI ASSISTANT REPLY */
[data-testid="stChatMessage"][aria-label="Chat message from assistant"],
[data-testid="stChatMessage"]:has([data-testid="stChatMessageAvatarAssistant"]) {{
  margin-left: 0 !important;
  margin-right: auto !important;
  flex-direction: row !important;
  background: var(--ai-bubble-bg) !important;
  border: 1px solid var(--ai-bubble-border) !important;
  border-left: 4px solid var(--accent) !important;
  border-radius: 4px 18px 18px 18px !important;
}}
[data-testid="stChatMessage"][aria-label="Chat message from assistant"] p,
[data-testid="stChatMessage"][aria-label="Chat message from assistant"] li,
[data-testid="stChatMessage"]:has([data-testid="stChatMessageAvatarAssistant"]) p {{
  color: var(--ai-bubble-ink) !important;
}}

/* RIGHT SIDE: USER QUERY */
[data-testid="stChatMessage"][aria-label="Chat message from user"],
[data-testid="stChatMessage"]:has([data-testid="stChatMessageAvatarUser"]) {{
  margin-left: auto !important;
  margin-right: 0 !important;
  flex-direction: row-reverse !important;
  background: var(--user-bubble-bg) !important;
  border: 1px solid var(--user-bubble-border) !important;
  border-right: 4px solid var(--user-bubble-border) !important;
  border-radius: 18px 4px 18px 18px !important;
}}
[data-testid="stChatMessage"][aria-label="Chat message from user"] [data-testid="stMarkdownContainer"],
[data-testid="stChatMessage"]:has([data-testid="stChatMessageAvatarUser"]) [data-testid="stMarkdownContainer"] {{
  text-align: right !important;
}}
[data-testid="stChatMessage"][aria-label="Chat message from user"] p,
[data-testid="stChatMessage"][aria-label="Chat message from user"] li,
[data-testid="stChatMessage"]:has([data-testid="stChatMessageAvatarUser"]) p {{
  color: var(--user-bubble-ink) !important;
  font-weight: 500 !important;
}}

/* Expander & Chips */
[data-testid="stExpander"] {{
  background: var(--surface) !important;
  border: 1px solid var(--ai-bubble-border) !important;
  border-radius: 10px !important;
  margin-top: 8px;
}}
.stButton > button, .stDownloadButton > button {{
  background: var(--surface) !important;
  border: 1px solid var(--ai-bubble-border) !important;
  border-radius: 10px !important;
}}
.stButton > button:hover {{
  border-color: var(--accent) !important;
  box-shadow: 0 0 14px var(--accent-glow) !important;
}}

/* Bottom Floating Input Box */
[data-testid="stChatInput"] {{
  background: var(--input-bg) !important;
  border: 1.5px solid var(--ai-bubble-border) !important;
  border-radius: 18px !important;
  padding: 6px 10px !important;
  backdrop-filter: blur(20px) !important;
  box-shadow: var(--shadow), 0 0 18px var(--accent-glow) !important;
}}
[data-testid="stChatInput"]:focus-within {{
  border-color: var(--accent) !important;
}}
[data-testid="stChatInput"] > div, [data-testid="stChatInput"] textarea {{
  background: transparent !important;
  color: var(--ink) !important;
}}
[data-testid="stChatInput"] textarea::placeholder {{
  color: var(--muted) !important;
  opacity: 1 !important;
}}
[data-testid="stChatInputSubmitButton"] {{
  background: linear-gradient(135deg, #0284C7 0%, #38BDF8 100%) !important;
  border-radius: 10px !important;
}}
[data-testid="stChatInputSubmitButton"] svg {{
  fill: #FFFFFF !important;
}}

@media (max-width: 640px) {{
  [data-testid="stChatMessage"] {{
    max-width: 90% !important;
  }}
}}
</style>
""",
    unsafe_allow_html=True,
)


# ----------------------------------------------------------------------------
# Render Message Helper
# ----------------------------------------------------------------------------
def render_message(msg: dict, idx: int):
    role = msg["role"]
    avatar = "🧑‍💻" if role == "user" else "💠"
    with st.chat_message(role, avatar=avatar):
        st.markdown(msg["content"])
        if msg.get("sources"):
            with st.expander("Retrieved RAG Sources"):
                for s in msg["sources"]:
                    st.write(f"- {s}")
        if role == "assistant":
            st.feedback("thumbs", key=f"fb_{idx}")


# ----------------------------------------------------------------------------
# Top Header Banner
# ----------------------------------------------------------------------------
st.markdown(
    """
    <div class="jarvis-banner">
      <div style="display:flex; align-items:center; gap:14px;">
        <div class="arc-core-mini"><div class="arc-core-dot"></div></div>
        <div>
          <h2 style="margin:0; font-size:1.4rem; letter-spacing:0.12em;">J.A.R.V.I.S.</h2>
          <div style="font-size:12px; opacity:0.75;">Multi-Document Neural RAG Interface</div>
        </div>
      </div>
      <div style="text-align:right; font-family:'Rajdhani',sans-serif; font-weight:700; font-size:12px; letter-spacing:0.08em;">
        <span style="color:#10B981;">● CORE ONLINE</span><br>
        <span style="opacity:0.75;">LEFT: AI REPLY &nbsp;|&nbsp; RIGHT: USER</span>
      </div>
    </div>
    """,
    unsafe_allow_html=True,
)

# ----------------------------------------------------------------------------
# Starter Prompts
# ----------------------------------------------------------------------------
if not st.session_state.messages:
    st.markdown(
        """
        <div style="text-align:center; max-width:540px; margin: 0 auto 1.2rem auto; font-size:14.5px; line-height:1.6;">
          Enter your <b>API Key</b> in the sidebar, attach a <b>PDF, DOCX, TXT, or CSV</b> via <b>+</b> below, and start chatting.
        </div>
        """,
        unsafe_allow_html=True,
    )
    prompts = [
        "💠 Summarize the uploaded document",
        "🔍 Extract key insights & facts",
        "⚡ Check system & API connection",
    ]
    cols = st.columns(len(prompts))
    for i, (col, text) in enumerate(zip(cols, prompts)):
        if col.button(text, key=f"starter_{i}", use_container_width=True):
            st.session_state.pending = text
            st.rerun()

# Render All Chat Messages (AI Left, User Right)
for idx, msg in enumerate(st.session_state.messages):
    render_message(msg, idx)

# ----------------------------------------------------------------------------
# Bottom Command & Document Upload Bar
# ----------------------------------------------------------------------------
submission = st.chat_input(
    "Type your message or attach a PDF / document (+)...",
    accept_file=True,
    file_type=["pdf", "docx", "txt", "csv", "xlsx"],
)

user_prompt = st.session_state.pending
st.session_state.pending = None

if submission:
    if submission.files:
        uploaded_file = submission.files[0]
        file_bytes = uploaded_file.read()
        with st.spinner(f"Processing {uploaded_file.name} in RAG backend..."):
            ingest_res = index_document_in_backend(
                uploaded_file.name, file_bytes, st.session_state.api_key
            )
        st.session_state.uploaded_doc_name = uploaded_file.name
        st.session_state.uploaded_doc_bytes = file_bytes
        st.session_state.doc_indexed = True
        st.toast(f"Indexed {uploaded_file.name}", icon="📄")

        if not submission.text and not user_prompt:
            st.session_state.messages.append(
                {
                    "role": "assistant",
                    "content": f"✅ {ingest_res['message']} Ask me anything about it!",
                    "sources": [uploaded_file.name],
                }
            )
            st.rerun()

    if submission.text:
        user_prompt = submission.text

if user_prompt:
    user_msg = {"role": "user", "content": user_prompt}
    st.session_state.messages.append(user_msg)
    render_message(user_msg, len(st.session_state.messages) - 1)

    with st.chat_message("assistant", avatar="💠"):
        placeholder = st.empty()
        placeholder.markdown("💠 *Querying RAG backend...*")
        reply = get_rag_answer(
            question=user_prompt,
            history=st.session_state.messages[:-1],
            api_key=st.session_state.api_key,
            doc_name=st.session_state.uploaded_doc_name,
        )
        shown = ""
        for word in reply["text"].split(" "):
            shown += word + " "
            placeholder.markdown(shown + "▌")
            time.sleep(0.015)
        placeholder.markdown(reply["text"])

        if reply.get("sources"):
            with st.expander("Retrieved RAG Sources"):
                for s in reply["sources"]:
                    st.write(f"- {s}")

    st.session_state.messages.append(
        {
            "role": "assistant",
            "content": reply["text"],
            "sources": reply.get("sources", []),
        }
    )
    st.rerun()