import os
from dotenv import load_dotenv
from langchain.agents import initialize_agent, AgentType
from langchain_openai import ChatOpenAI

from tools import (
    search_documents,
    summarize_document,
    compare_documents,
)

load_dotenv()

SYSTEM_PROMPT = """
你是"文脉搜"，山东科技大学校园知识助手。

请根据用户问题调用合适工具回答。
"""


def get_llm():
    api_key = os.getenv("MOONSHOT_API_KEY")
    if not api_key or api_key == "你的API密钥":
        return None
    return ChatOpenAI(
        model="moonshot-v1-8k",
        temperature=0.3,
        openai_api_key=api_key,
        openai_api_base="https://api.moonshot.cn/v1",
    )


def create_agent_executor():
    llm = get_llm()
    if llm is None:
        raise RuntimeError("LLM 未配置，请检查 MOONSHOT_API_KEY 环境变量")

    tools = [
        search_documents,
        summarize_document,
        compare_documents,
    ]

    agent_executor = initialize_agent(
        tools=tools,
        llm=llm,
        agent=AgentType.STRUCTURED_CHAT_ZERO_SHOT_REACT_DESCRIPTION,
        verbose=True,
        return_intermediate_steps=True,
        handle_parsing_errors=True,
        max_iterations=5,
    )

    return agent_executor


def run_agent(question: str, chat_history=None):
    """运行 Agent 并返回结果和中间步骤。"""
    agent_executor = create_agent_executor()

    # ZERO_SHOT_REACT_DESCRIPTION 不原生支持多轮对话
    # 将历史对话拼接到问题中
    if chat_history:
        history_lines = []
        for role, content in chat_history[-4:]:
            if role == "human":
                history_lines.append(f"用户: {content}")
            else:
                history_lines.append(f"助手: {content}")
        history_text = "\n".join(history_lines)
        input_text = f"历史对话:\n{history_text}\n\n当前问题: {question}"
    else:
        input_text = question

    result = agent_executor.invoke({"input": input_text})

    return {
        "output": result["output"],
        "intermediate_steps": result.get("intermediate_steps", []),
    }
