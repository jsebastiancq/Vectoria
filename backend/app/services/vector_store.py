from typing import List, Dict, Any
import math
import random

class VectorStore:
    """
    Motor de almacenamiento y búsqueda vectorial.
    Gestiona los embeddings (representaciones numéricas) de los documentos
    para permitir búsquedas semánticas.
    """
    
    def __init__(self):
        # En memoria para la demo. En producción: ChromaDB, Pinecone, Pgvector.
        self.vectors: Dict[str, List[float]] = {}
        self.documents: Dict[str, Dict] = {}
        self.dimension = 384  # Dimensión típica de modelos como all-MiniLM-L6-v2

    async def add_documents(self, processed_docs: List[Dict[str, Any]]):
        """
        Vectoriza y almacena los documentos.
        """
        for doc in processed_docs:
            for i, chunk in enumerate(doc["chunks"]):
                chunk_id = f"{doc['id']}_{i}"
                vector = self._generate_embedding(chunk)
                
                self.vectors[chunk_id] = vector
                self.documents[chunk_id] = {
                    "text": chunk,
                    "metadata": {
                        "source": doc["filename"],
                        "type": doc["type"],
                        "chunk_index": i
                    }
                }
            print(f"--> Documento {doc['filename']} vectorizado y almacenado ({len(doc['chunks'])} chunks).")

    async def search_similarity(self, query: str, k: int = 3) -> List[Dict]:
        """
        Realiza una búsqueda semántica comparando el vector del query
        contra la base de datos vectorial utilizando similitud coseno.
        """
        query_vector = self._generate_embedding(query)
        
        results = []
        for chunk_id, vector in self.vectors.items():
            score = self._cosine_similarity(query_vector, vector)
            if score > 0.5:  # Umbral de relevancia
                results.append({
                    "score": score,
                    "content": self.documents[chunk_id]["text"],
                    "metadata": self.documents[chunk_id]["metadata"]
                })
        
        # Ordenar por score descendente
        results.sort(key=lambda x: x["score"], reverse=True)
        return results[:k]

    def _generate_embedding(self, text: str) -> List[float]:
        """
        Simula la generación de embeddings.
        En producción: return model.encode(text)
        """
        # Retorna un vector aleatorio normalizado para mantener la interfaz funcional
        vec = [random.uniform(-1, 1) for _ in range(self.dimension)]
        norm = math.sqrt(sum(x*x for x in vec))
        return [x/norm for x in vec]

    def _cosine_similarity(self, v1: List[float], v2: List[float]) -> float:
        """
        Calcula la similitud coseno entre dos vectores.
        """
        dot_product = sum(a*b for a, b in zip(v1, v2))
        # Asumiendo vectores normalizados, la magnitud es 1
        return dot_product
