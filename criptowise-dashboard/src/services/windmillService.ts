/**
 * Serviço para comunicação com Windmill - VERSÃO FINAL (ALASCA)
 * Este serviço utiliza o Proxy configurado no Vite para evitar erros de CORS.
 */

export interface AnalysisData {
  ultima_execucao: string;
  quantidade_noticias: number;
  status?: string;
  [key: string]: any;
}

// Essas constantes buscam os valores do seu arquivo .env
const WINDMILL_URL = import.meta.env.VITE_WINDMILL_URL || '/windmill-api';
const WINDMILL_TOKEN = import.meta.env.VITE_WINDMILL_TOKEN || '';
const WINDMILL_WORKSPACE = import.meta.env.VITE_WINDMILL_WORKSPACE || '';
const WINDMILL_WORKFLOW = import.meta.env.VITE_WINDMILL_WORKFLOW || '';

/**
 * BUSCAR STATUS: Esta função lê a variável de status do Windmill.
 * É a função principal que alimenta o Dashboard (AgentStatus).
 */
export async function fetchAnalysisData(): Promise<AnalysisData | null> {
  try {
    if (!WINDMILL_TOKEN) {
      console.error('Token do Windmill não encontrado no .env');
      return null;
    }

    // A URL utiliza o prefixo do proxy (/windmill-api) definido no vite.config.ts
    const url = `${WINDMILL_URL}/api/w/${WINDMILL_WORKSPACE}/variable/get/${WINDMILL_WORKFLOW}`;
    
    console.log('Solicitando status ao Windmill via Proxy...');

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        // Com o Proxy, o cabeçalho de Authorization é permitido sem erro de CORS
        'Authorization': `Bearer ${WINDMILL_TOKEN}`,
        'Content-Type': 'application/json'
      },
    });

    if (!response.ok) {
      console.error(`Erro na API Windmill: ${response.status} ${response.statusText}`);
      return null;
    }

    const data = await response.json();

    // O Windmill armazena variáveis como string. Se for o caso, fazemos o parse para objeto.
    const parsed = typeof data === 'string' ? JSON.parse(data) : data;

    console.log('Dados do Agente recebidos:', parsed);

    // Retornamos os dados mapeados para o formato que o Front-end espera
    return {
      ultima_execucao: parsed.ultima_execucao || new Date().toISOString(),
      quantidade_noticias: Number(parsed.quantidade_noticias) || 0,
      status: parsed.status || 'Ativo',
      ...parsed,
    };
  } catch (error) {
    console.error('Erro crítico ao conectar com Windmill:', error);
    return null;
  }
}

/**
 * EXECUTAR WORKFLOW: Função para disparar o robô manualmente via Dashboard.
 * Nota: Pode exigir configuração adicional de CORS no Windmill para chamadas POST diretas.
 */
export async function executeWindmillWorkflow(params: Record<string, any> = {}): Promise<any> {
  try {
    if (!WINDMILL_TOKEN) return null;

    // Para rodar scripts/flows, o endpoint muda para /jobs/run/p/
    const url = `${WINDMILL_URL}/api/w/${WINDMILL_WORKSPACE}/jobs/run/p/${WINDMILL_WORKFLOW}`;
    
    console.log('Disparando execução manual do Agente...');

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${WINDMILL_TOKEN}`,
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error(`Falha ao disparar workflow: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao disparar workflow no Windmill:', error);
    return null;
  }
}