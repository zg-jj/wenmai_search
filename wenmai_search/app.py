import os

os.environ["PYTHONUTF8"] = "1"

import streamlit as st
from dotenv import load_dotenv
from rag_chain import init_vectorstore
from agent import run_agent

load_dotenv()

# 页面配置
st.set_page_config(
    page_title="文脉搜 - 校园知识智能体",
    page_icon="🎓",
    layout="wide",
)

# 样式
st.markdown(
    """
<style>
    .stApp {
        background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
    }
    .main-header {
        text-align: center;
        color: white;
        padding: 2rem;
        background: rgba(0,0,0,0.3);
        border-radius: 20px;
        margin-bottom: 2rem;
    }
    .main-header h1 {
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
    }
    .main-header p {
        font-size: 1.1rem;
        opacity: 0.9;
    }
    .chat-message {
        background: rgba(255,255,255,0.95);
        border-radius: 15px;
        padding: 1rem;
        margin: 0.5rem 0;
        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        border-left: 5px solid #2a5298;
    }
    .stButton>button {
        background: linear-gradient(90deg, #1e3c72, #2a5298);
        color: white;
        border-radius: 25px;
        border: none;
        padding: 0.5rem 1.5rem;
        font-weight: bold;
    }
    .stButton>button:hover {
        background: linear-gradient(90deg, #2a5298, #1e3c72);
        color: white;
    }
    .sidebar-content {
        background: rgba(255,255,255,0.1);
        border-radius: 15px;
        padding: 1rem;
    }
    div[data-testid="stSidebar"] {
        background: rgba(0,0,0,0.2);
    }
    .thinking-box {
        background: rgba(0,0,0,0.05);
        border-radius: 10px;
        padding: 0.8rem;
        margin: 0.5rem 0;
        font-size: 0.9rem;
    }
    .tool-call {
        background: #e3f2fd;
        border-left: 4px solid #2196f3;
        border-radius: 8px;
        padding: 0.6rem;
        margin: 0.4rem 0;
    }
    .tool-result {
        background: #e8f5e9;
        border-left: 4px solid #4caf50;
        border-radius: 8px;
        padding: 0.6rem;
        margin: 0.4rem 0;
        font-size: 0.85rem;
        max-height: 150px;
        overflow-y: auto;
    }
</style>
""",
    unsafe_allow_html=True,
)

# 头部
st.markdown(
    """
<div class="main-header">
    <h1>🎓 文脉搜 · 校园知识智能体</h1>
    <p>基于 Agent 架构的智能检索助手 | 自主决策 · 工具调用 · 实时展示</p>
    <p style="font-size: 0.9rem;">山东科技大学 · 思途杯挑战赛</p>
</div>
""",
    unsafe_allow_html=True,
)

# 侧边栏
with st.sidebar:
    st.markdown("### 🎯 功能说明")
    st.markdown(
        """
    - 🤖 **Agent 智能体**: LLM 自主决策调用工具
    - 🔍 **智能检索**: 语义搜索校园通知文档
    - 📝 **文档总结**: 自动提炼核心内容
    - 🔄 **文档对比**: 分析两篇文档差异
    """
    )

    st.markdown("---")
    st.markdown("### 💡 示例问题")
    st.info(
        """
    • 学校有哪些奖学金政策？
    • 总结一下歌手大赛的通知
    • 对比一下歌手大赛和思途杯
    • 思途杯什么时候举办？
    """
    )

    st.markdown("---")
    st.markdown("### 🔧 系统状态")

    # 检查API配置
    api_key = os.getenv("MOONSHOT_API_KEY", "")
    if api_key and api_key != "你的API密钥":
        st.success("✅ API已配置")
    else:
        st.warning("⚠️ API未配置，Agent 无法运行")

    st.markdown("---")
    st.markdown("### 👥 团队信息")
    st.markdown(
        """
    - **项目名称**: 文脉搜
    - **赛道**: Agent智能体设计
    - **技术栈**: LangChain Agent + Chroma + Streamlit
    """
    )

# 初始化会话状态
if "messages" not in st.session_state:
    st.session_state.messages = []

# 初始化向量库
@st.cache_resource(show_spinner=False)
def init_system():
    try:
        return init_vectorstore()
    except Exception as e:
        st.error(f"初始化失败: {e}")
        return None

vectorstore = init_system()

# 检查系统状态
if vectorstore is None:
    st.warning(
        """
    ⚠️ **系统未就绪**

    请在 `data` 文件夹中放入PDF或TXT文档，然后刷新页面。

    **支持的文档类型:**
    - 学校通知
    - 规章制度
    - 竞赛公告
    """
    )
    st.stop()

# 清空对话按钮
col1, col2 = st.columns([6, 1])
with col2:
    if st.button("🗑️ 清空对话", use_container_width=True):
        st.session_state.messages = []
        st.rerun()

st.success("✅ Agent 已就绪，开始提问吧！")

# 显示历史消息
for msg in st.session_state.messages:
    with st.chat_message(msg["role"]):
        if msg["role"] == "assistant" and msg.get("thinking"):
            # 展示思考过程
            with st.expander("🔍 查看 Agent 思考过程", expanded=False):
                for step in msg["thinking"]:
                    st.markdown(
                        f"""
                        <div class="tool-call">
                            <b>🛠️ 调用工具:</b> <code>{step['tool']}</code><br>
                            <b>输入参数:</b> <code>{step['input']}</code>
                        </div>
                        """,
                        unsafe_allow_html=True,
                    )
                    result_preview = step["result"][:300] + "..." if len(step["result"]) > 300 else step["result"]
                    st.markdown(
                        f"""
                        <div class="tool-result">
                            <b>📤 执行结果:</b><br>{result_preview}
                        </div>
                        """,
                        unsafe_allow_html=True,
                    )
        st.markdown(msg["content"])

# 用户输入
if prompt := st.chat_input("输入你的问题，例如：学校有哪些奖学金？"):
    # 添加用户消息
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)

    # 生成回复
    with st.chat_message("assistant"):
        with st.spinner("🤖 Agent 正在思考并调用工具..."):
            try:
                # 构建历史对话记录
                chat_history = []
                for msg in st.session_state.messages[:-1]:
                    if msg["role"] == "user":
                        chat_history.append(("human", msg["content"]))
                    else:
                        chat_history.append(("ai", msg["content"]))

                # 运行 Agent
                result = run_agent(prompt, chat_history=chat_history)

                # 解析中间步骤
                thinking_steps = []
                for action, observation in result.get("intermediate_steps", []):
                    thinking_steps.append(
                        {
                            "tool": action.tool,
                            "input": str(action.tool_input),
                            "result": str(observation),
                        }
                    )

                # 如果有中间步骤，展示思考过程
                if thinking_steps:
                    with st.expander("🔍 查看 Agent 思考过程", expanded=False):
                        for step in thinking_steps:
                            st.markdown(
                                f"""
                                <div class="tool-call">
                                    <b>🛠️ 调用工具:</b> <code>{step['tool']}</code><br>
                                    <b>输入参数:</b> <code>{step['input']}</code>
                                </div>
                                """,
                                unsafe_allow_html=True,
                            )
                            result_preview = (
                                step["result"][:300] + "..."
                                if len(step["result"]) > 300
                                else step["result"]
                            )
                            st.markdown(
                                f"""
                                <div class="tool-result">
                                    <b>📤 执行结果:</b><br>{result_preview}
                                </div>
                                """,
                                unsafe_allow_html=True,
                            )

                # 展示最终回答
                st.markdown(result["output"])

                # 保存到会话状态
                st.session_state.messages.append(
                    {
                        "role": "assistant",
                        "content": result["output"],
                        "thinking": thinking_steps,
                    }
                )

            except Exception as e:
                error_msg = f"Agent 运行出错: {str(e)}"
                st.error(error_msg)
                st.info("💡 提示: 请检查 data 文件夹中是否有文档，以及 API 配置是否正确")

# 底部
st.markdown("---")
st.caption("💡 文脉搜 · 基于 Agent 架构的校园智能检索系统 | 山东科技大学思途杯挑战赛")