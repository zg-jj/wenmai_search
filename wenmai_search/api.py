from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List
from contextlib import asynccontextmanager
import uvicorn
import os
import sys

app = FastAPI(title="文脉搜 API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage] = []

class ChatStep(BaseModel):
    tool: str
    input: str
    result: str

class ChatResponse(BaseModel):
    output: str
    thinking: List[ChatStep] = []

_vectorstore_initialized = False

def _ensure_vectorstore():
    global _vectorstore_initialized
    if not _vectorstore_initialized:
        from rag_chain import init_vectorstore
        vs = init_vectorstore()
        if vs:
            print("[OK] 向量库初始化成功")
        else:
            print("[WARN] 向量库为空，请在 data 文件夹放入文档")
        _vectorstore_initialized = True

@app.post("/api/chat")
async def chat(request: ChatRequest):
    _ensure_vectorstore()
    from agent import run_agent

    chat_history = [(msg.role, msg.content) for msg in request.history]
    result = run_agent(request.message, chat_history=chat_history)

    thinking = []
    for action, observation in result.get("intermediate_steps", []):
        thinking.append(ChatStep(
            tool=action.tool,
            input=str(action.tool_input),
            result=str(observation)[:500]
        ))

    return ChatResponse(output=result["output"], thinking=thinking)

@app.get("/api/health")
async def health():
    return {"status": "ok"}

# 静态文件 — 使用绝对路径避免工作目录问题
STATIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "web")
app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="web")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
