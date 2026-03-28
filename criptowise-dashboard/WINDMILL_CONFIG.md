# Configuração do Windmill

Este projeto está configurado para se conectar com o Windmill. Siga os passos abaixo para configurar a conexão:

## 1. Configuração de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```env
VITE_WINDMILL_URL=https://app.windmill.dev
VITE_WINDMILL_TOKEN=seu_token_aqui
VITE_WINDMILL_WORKSPACE=u/seu_usuario
VITE_WINDMILL_WORKFLOW=f/seu_workspace/seu_workflow
```

## 2. Estrutura da Resposta Esperada

O workflow do Windmill deve retornar um JSON com a seguinte estrutura:

```json
{
  "result": {
    "proxima_analise": "14:00",
    "ultima_analise": "13:00",
    "noticias": 10
  }
}
```

Ou diretamente:

```json
{
  "proxima_analise": "14:00",
  "ultima_analise": "13:00",
  "noticias": 10
}
```

## 3. Testando a Conexão

No aplicativo, clique no botão **"🔄 Sincronizar Windmill"** localizado no canto superior direito da página principal.

O aplicativo tentará:
1. Conectar ao Windmill usando o token configurado
2. Executar o workflow especificado
3. Exibir os dados recebidos no card "Última Análise"

## 4. Logs de Debug

Abra o console do navegador (F12) para ver os logs de debug:

```
Conectando ao Windmill: https://app.windmill.dev/api/w/...
Dados recebidos do Windmill: {...}
```

## 5. Endpoints Disponíveis

### Função: `fetchAnalysisData()`
Faz uma requisição GET para obter os dados do workflow.

### Função: `executeWindmillWorkflow(params)`
Executa o workflow com parâmetros POST personalizados.

## 6. Hook Customizado

Use o hook `useWindmillData()` para obter os dados em qualquer componente:

```tsx
const { data, loading, error, refetch } = useWindmillData();

// data: dados retornados do Windmill
// loading: boolean indicando se está carregando
// error: mensagem de erro se houver
// refetch: função para buscar os dados novamente
```
