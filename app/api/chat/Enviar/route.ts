
import { NextResponse } from 'next/server';
import { chatEmitter } from '../stream/emitter';

export async function POST(request: Request) {
  try {
    const { utilizador, texto } = await request.json();

    if (!texto || !texto.trim()) {
      return NextResponse.json({ erro: 'Mensagem vazia' }, { status: 400 });
    }

    const novaMensagem = {
      id: crypto.randomUUID(),
      utilizador: utilizador || 'Anónimo',
      texto: texto.trim(),
      data: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }),
    };

    chatEmitter.emit('nova-mensagem', novaMensagem);

    return NextResponse.json({ sucesso: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ erro: 'Erro interno' }, { status: 500 });
  }
}
