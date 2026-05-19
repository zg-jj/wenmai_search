from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from document_loader import load_documents
import os

_VECTORSTORE = None


def _get_embeddings():
    return HuggingFaceEmbeddings(
        model_name="sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2",
        model_kwargs={"device": "cpu"},
    )


def init_vectorstore(persist_dir: str = "vector_db"):
    """加载文档并初始化向量库。首次运行时创建，之后复用。"""
    global _VECTORSTORE

    docs = load_documents()
    if not docs:
        return None

    embeddings = _get_embeddings()

    if os.path.exists(persist_dir) and len(os.listdir(persist_dir)) > 0:
        _VECTORSTORE = Chroma(
            persist_directory=persist_dir, embedding_function=embeddings
        )
    else:
        _VECTORSTORE = Chroma.from_documents(
            documents=docs, embedding=embeddings, persist_directory=persist_dir
        )

    return _VECTORSTORE


def get_vectorstore():
    """获取已初始化的向量库。"""
    if _VECTORSTORE is None:
        raise RuntimeError("向量库未初始化，请先调用 init_vectorstore()")
    return _VECTORSTORE


def get_retriever(search_k: int = 4):
    """获取文档检索器。"""
    vs = get_vectorstore()
    return vs.as_retriever(search_kwargs={"k": search_k})


if __name__ == "__main__":
    vs = init_vectorstore()
    if vs:
        retriever = get_retriever()
        docs = retriever.invoke("奖学金")
        print(f"检索到 {len(docs)} 个片段")
        for d in docs:
            print(d.page_content[:100])
