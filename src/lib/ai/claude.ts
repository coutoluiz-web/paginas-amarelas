import Anthropic from '@anthropic-ai/sdk';

export function getClaudeClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new Anthropic({ apiKey });
}

export async function generateClaudeText(prompt: string) {
  const anthropic = getClaudeClient();
  if (!anthropic) {
    throw new Error('Chave ANTHROPIC_API_KEY não foi configurada no arquivo .env.local');
  }

  const candidateModels = [
    'claude-sonnet-4-5-20250929',
    'claude-sonnet-5',
    'claude-haiku-4-5-20251001',
    'claude-opus-5'
  ];

  for (const modelName of candidateModels) {
    try {
      const message = await anthropic.messages.create({
        model: modelName,
        max_tokens: 1024,
        messages: [{ role: 'user', content: prompt }],
      });

      const content = message.content[0];
      if (content.type === 'text') {
        return content.text;
      }
    } catch (e: any) {
      if (e?.status === 404 || e?.message?.includes('not_found')) {
        continue;
      }
      throw e;
    }
  }

  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-5-20250929',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }],
  });
  const content = message.content[0];
  return content.type === 'text' ? content.text : '';
}
