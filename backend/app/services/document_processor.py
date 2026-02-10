from typing import List, Dict, Any
import uuid
from datetime import datetime

class DocumentProcessor:
    """
    Servicio encargado de la extracción y limpieza de texto de documentos.
    Simula el proceso de OCR y parsing de PDFs/Imágenes.
    """
    
    async def process_file(self, filename: str, content: bytes) -> Dict[str, Any]:
        """
        Procesa un archivo binario y extrae su contenido textual y metadatos.
        """
        # Simulación de extracción de texto (en producción usaría PyPDF2, pdfplumber, o Tesseract OCR)
        print(f"--> Procesando documento: {filename}")
        
        # Lógica simulada de extracción basada en el nombre para la demo
        extracted_text = ""
        doc_type = "unknown"
        
        if "manual" in filename.lower():
            doc_type = "manual_tecnico"
            extracted_text = """
            MANUAL DE MANTENIMIENTO - COMPRESOR A-103
            Capítulo 4: Lubricación
            ...
            IMPORTANTE: Se ha actualizado la frecuencia de re-engrase a 400 horas operativas
            debido a las condiciones de alta temperatura en planta.
            ...
            Utilizar grasa de litio complejo NLGI 2.
            """
        elif "report" in filename.lower() or "reporte" in filename.lower():
            doc_type = "reporte_inspeccion"
            extracted_text = """
            REPORTE DE VIBRACIONES - NOVIEMBRE 2025
            Equipo: A-103
            Punto de medición: Rodamiento Lado Acople (DE)
            
            Resultados:
            - Velocidad RMS: 8.5 mm/s (ALARM)
            - Aceleración Peak: 12 gE
            
            Conclusión:
            Se observan patrones de fallo en pista externa. Se recomienda inspección inmediata.
            """
        else:
            doc_type = "documento_general"
            extracted_text = "Contenido genérico extraído del documento para análisis vectorial."

        return {
            "id": str(uuid.uuid4()),
            "filename": filename,
            "type": doc_type,
            "content": extracted_text,
            "processed_at": datetime.now().isoformat(),
            "chunks": self._create_chunks(extracted_text)
        }

    def _create_chunks(self, text: str, chunk_size: int = 500) -> List[str]:
        """
        Divide el texto en fragmentos (chunks) para optimizar la vectorización.
        Crucial para mantener el contexto dentro de la ventana del modelo de embeddings.
        """
        # Implementación simple de chunking por caracteres
        return [text[i:i+chunk_size] for i in range(0, len(text), chunk_size)]
