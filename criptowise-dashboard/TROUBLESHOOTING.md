# 🔧 Troubleshooting - Conexão Windmill

## Erro 404: Endpoint não encontrado

Se você receber erro 404 ao testar a conexão, significa que o workflow especificado não está acessível.

### Checklist:

1. **Verificar o nome correto do workflow**
   - Acesse sua conta no Windmill: https://app.windmill.dev
   - Vá em "Scripts" ou "Flows"
   - Copie o path exato do seu script/flow
   - Exemplo: `f/criptowise/status_agente` ou `u/mayarafranciele/f/status_agente`

2. **Verificar o token**
   - Gerado em: Settings → API Tokens
   - Verifique se ainda está válido
   - Gere um novo se necessário

3. **Verificar o workspace**
   - Seu workspace deve estar no formato `u/seu_usuario`
   - Você pode encontrar em: https://app.windmill.dev/settings/workspace

### Testado com sucesso?

Se a conexão foi bem-sucedida (status 200), você deve receber uma resposta JSON como:

```json
{
  "completed_at": "2024-03-25T12:00:00Z",
  "started_at": "2024-03-25T11:59:00Z",
  "success": true,
  "result": {
    "proxima_analise": "14:00",
    "ultima_analise": "13:00",
    "noticias": 10
  }
}
```

## Estrutura esperada do retorno

Seu script/workflow do Windmill deve retornar um objeto com:

- `proxima_analise` (string): Hora da próxima análise (ex: "14:00")
- `ultima_analise` (string): Hora da última análise (ex: "13:00")  
- `noticias` (number): Quantidade de notícias na última análise

## Como testar no Windmill

1. Abra seu script/flow no Windmill
2. Clique em "Test"
3. Execute o teste
4. Verifique se retorna os dados esperados

## Próximos passos após conexão bem-sucedida

1. O botão "🔄 Sincronizar Windmill" na página principal fará a requisição
2. Os dados serão exibidos no card "Última Análise"
3. Os dados são atualizados a cada 5 minutos automaticamente

## Dúvidas?

Verificar logs no console do navegador (F12) para mais detalhes sobre a requisição e resposta.
