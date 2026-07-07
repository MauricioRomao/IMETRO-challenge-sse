
'use server'; 
import { chatEmitter, MensagemChat } from './emitter';

export async function enviarMensagemAction(utilizador: string, texto: string) {
  if (!texto || !texto.trim()) {
    return { erro: 'A mensagem não pode estar vazia.' };
  }

  const novaMensagem: MensagemChat = {
    id: crypto.randomUUID(),
    utilizador: utilizador.trim() || 'Anónimo',
    texto: texto.trim(),
    data: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }),
  };

  // Dispara o barramento que a rota GET (/api/chat/stream) está a escutar
  chatEmitter.emit('nova-mensagem', novaMensagem);

  return { sucesso: true };
}
