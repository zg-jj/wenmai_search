from langchain_core.tools import tool
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
from rag_chain import get_retriever
import os


def _get_llm():
    """获取配置好的 LLM 实例。"""
    api_key = os.getenv("MOONSHOT_API_KEY")
    if not api_key:
        return None
    return ChatOpenAI(
        model="moonshot-v1-8k",
        temperature=0.3,
        openai_api_key=api_key,
        openai_api_base=os.getenv("OPENAI_BASE_URL", "https://api.moonshot.cn/v1"),
    )


@tool
def search_documents(query: str) -> str:
    """检索与查询相关的校园文档片段。

    用于回答用户关于学校通知、规章制度、竞赛信息等具体问题。
    当你需要查找校园里的特定信息时，请使用此工具。

    Args:
        query: 搜索关键词或用户问题，例如"奖学金政策"、"歌手大赛时间"
    """
    try:
        retriever = get_retriever(search_k=4)
        docs = retriever.invoke(query)
        if not docs:
            return "未找到相关文档。"

        results = []
        for i, doc in enumerate(docs, 1):
            source = doc.metadata.get("source", "未知来源")
            results.append(f"[片段{i}] 来源: {source}\n{doc.page_content}")

        return "\n\n".join(results)
    except Exception as e:
        return f"检索出错: {str(e)}"


@tool
def summarize_document(topic: str) -> str:
    """总结某类校园文档的核心内容。

    当用户明确要求"总结"、"概括"某个通知、政策或主题时使用此工具。

    Args:
        topic: 要总结的文档主题，例如"歌手大赛"、"奖学金通知"
    """
    try:
        retriever = get_retriever(search_k=3)
        docs = retriever.invoke(topic)
        if not docs:
            return f"未找到与'{topic}'相关的文档。"

        context = "\n\n".join([doc.page_content for doc in docs])

        llm = _get_llm()
        if llm is None:
            return "API 未配置，无法生成总结。"

        prompt = PromptTemplate.from_template(
            """请根据以下校园文档内容，提炼核心要点，要求简洁明了，200字以内：

文档内容：
{context}

总结："""
        )

        chain = prompt | llm
        result = chain.invoke({"context": context})
        return result.content
    except Exception as e:
        return f"总结出错: {str(e)}"


@tool
def compare_documents(topic_a: str, topic_b: str) -> str:
    """对比两类校园文档的内容异同。

    当用户要求"对比"、"比较"两个主题或文档时使用此工具。

    Args:
        topic_a: 第一个文档主题，例如"歌手大赛"
        topic_b: 第二个文档主题，例如"思途杯"
    """
    try:
        retriever = get_retriever(search_k=3)

        docs_a = retriever.invoke(topic_a)
        docs_b = retriever.invoke(topic_b)

        if not docs_a:
            return f"未找到与'{topic_a}'相关的文档。"
        if not docs_b:
            return f"未找到与'{topic_b}'相关的文档。"

        context_a = "\n\n".join([doc.page_content for doc in docs_a])
        context_b = "\n\n".join([doc.page_content for doc in docs_b])

        llm = _get_llm()
        if llm is None:
            return "API 未配置，无法生成对比。"

        prompt = PromptTemplate.from_template(
            """请对比以下两篇校园文档，列出主要相同点和不同点：

文档A（{topic_a}）：
{context_a}

文档B（{topic_b}）：
{context_b}

对比结果："""
        )

        chain = prompt | llm
        result = chain.invoke(
            {
                "topic_a": topic_a,
                "topic_b": topic_b,
                "context_a": context_a,
                "context_b": context_b,
            }
        )
        return result.content
    except Exception as e:
        return f"对比出错: {str(e)}"
