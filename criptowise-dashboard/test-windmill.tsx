import React, { useEffect, useState } from "react";

interface AgentStatusData {
  ultima_execucao: string;
  quantidade_noticias: number;
}

const AgentStatus = () => {
  const [status, setStatus] = useState<AgentStatusData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      // 1. Pegando as variáveis do ambiente
      const baseUrl = (import.meta as any).env.VITE_WINDMILL_URL;
      const workspace = (import.meta as any).env.VITE_WINDMILL_WORKSPACE;
      const variablePath = (import.meta as any).env.VITE_WINDMILL_WORKFLOW;
      const token = (import.meta as any).env.VITE_WINDMILL_TOKEN;

      // 2. Montando a URL exata da API do Windmill
      const url = `${baseUrl}/api/w/${workspace}/variable/get/${variablePath}`;
      // DEBUG: Veja no console do navegador se a URL e o Token estão saindo certos
      console.log("Tentando conectar em:", url);
      console.log("Token (início):", token?.substring(0, 10) + "...");

      try {
        const response = await fetch(url, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();
          
          // O Windmill pode retornar o JSON direto ou uma string JSON. 
          // Esse tratamento garante que o 'status' receba um objeto válido.
          let parsedData = data;
          if (typeof data === "string") {
            try {
              parsedData = JSON.parse(data);
            } catch (e) {
              console.error("Erro ao converter string para JSON:", e);
            }
          }
          
          setStatus(parsedData);
        } else {
          console.error("Erro na API Windmill. Status:", response.status);
          // Se der 404, verifique se o Path da variável no Windmill está idêntico ao .env
        }
      } catch (error) {
        console.error("Erro de conexão/rede:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, []);

  if (loading) return <span>Carregando...</span>;
  
  // Se não houver status, exibe o fallback
  if (!status || !status.ultima_execucao) {
    return <span>--:--</span>;
  }

  // Formatação da hora
  const horaFormatada = new Date(status.ultima_execucao).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <span>
      {horaFormatada} ({status.quantidade_noticias} notícias)
    </span>
  );
};

export default AgentStatus;