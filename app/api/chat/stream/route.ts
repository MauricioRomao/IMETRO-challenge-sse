import { chatEmitter, MensagemChat } from './emitter';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request) {
  const responseStream = new TransformStream<Uint8Array, Uint8Array>();
  const writer = responseStream.writable.getWriter();
  const encoder = new TextEncoder();

 
  const enviarMensagemParaCliente = (data: MensagemChat): void => {
    try {
      writer.write(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
    } catch (err) {
    
    }
  };

  chatEmitter.on('nova-mensagem', enviarMensagemParaCliente);

 
  request.signal.addEventListener('abort', () => {
    chatEmitter.off('nova-mensagem', enviarMensagemParaCliente);
    try {
      writer.close();
    } catch (e) {
    
    }
  });

  return new Response(responseStream.readable, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform, private',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no', 
    },
  });
}
