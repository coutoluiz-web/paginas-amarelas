import { NextResponse } from 'next/server';
import { generateGeminiText } from '@/lib/ai/gemini';
import { generateClaudeText } from '@/lib/ai/claude';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt, provider = 'gemini' } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'O parâmetro "prompt" é obrigatório.' },
        { status: 400 }
      );
    }

    if (provider === 'claude') {
      if (!process.env.ANTHROPIC_API_KEY) {
        return NextResponse.json({
          response: '⚠️ A chave ANTHROPIC_API_KEY ainda não foi preenchida no arquivo .env.local (ou nas variáveis da Vercel). Insira a chave para habilitar o Claude.',
          provider: 'claude',
          configured: false,
        });
      }
      const reply = await generateClaudeText(prompt);
      return NextResponse.json({ response: reply, provider: 'claude', configured: true });
    }

    // Padrão: Gemini
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        response: '⚠️ A chave GEMINI_API_KEY ainda não foi preenchida no arquivo .env.local (ou nas variáveis da Vercel). Insira a chave para habilitar o Gemini.',
        provider: 'gemini',
        configured: false,
      });
    }
    const reply = await generateGeminiText(prompt);
    return NextResponse.json({ response: reply, provider: 'gemini', configured: true });

  } catch (error: any) {
    console.error('Erro na API de IA:', error);
    return NextResponse.json(
      { error: error?.message || 'Falha ao processar requisição de IA.' },
      { status: 500 }
    );
  }
}
