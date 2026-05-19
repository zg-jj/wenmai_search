import os
from typing import List
from langchain_community.document_loaders import PyPDFLoader, TextLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.schema import Document
def load_documents(data_dir: str = "data") -> List[Document]:
    documents = []
    
    if not os.path.exists(data_dir):
        os.makedirs(data_dir)
        print(f"[OK] 已创建 {data_dir} 文件夹，请放入PDF/TXT文档")
        return []
    
    for filename in os.listdir(data_dir):
        path = os.path.join(data_dir, filename)
        if filename.endswith(".pdf"):
            try:
                loader = PyPDFLoader(path)
                documents.extend(loader.load())
                print(f"[OK] 加载PDF: {filename}")
            except Exception as e:
                print(f"[ERR] 加载PDF失败 {filename}: {e}")
        elif filename.endswith(".txt") or filename.endswith(".md"):
            try:
                loader = TextLoader(path, encoding="utf-8")
                documents.extend(loader.load())
                print(f"[OK] 加载文本: {filename}")
            except Exception as e:
                print(f"[ERR] 加载文本失败 {filename}: {e}")
    
    if not documents:
        print("[WARN] 未找到文档，请在 data 文件夹放入PDF或TXT文件")
        return []
    
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50,
        separators=["\n\n", "\n", "。", "；", " ", ""]
    )
    
    chunks = splitter.split_documents(documents)
    
    for i, chunk in enumerate(chunks):
        chunk.metadata["chunk_id"] = i
    
    print(f"[OK] 加载完成：{len(documents)} 个文档 → {len(chunks)} 个文本块")
    return chunks

if __name__ == "__main__":
    docs = load_documents()
    for doc in docs[:2]:
        print(doc.page_content[:100])