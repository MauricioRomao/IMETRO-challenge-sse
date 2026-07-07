import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { POST } from '';
import { chatEmitter, MensagemChat } from '';

jest.mock('../app/api/chat/stream/emitter', () => {
  const { EventEmitter } = require('events');
  return {
    chatEmitter: new EventEmitter(),
  };
});

describe('POST /api/chat/enviar', () => {
  beforeEach(() => {
    chatEmitter.removeAllListeners();
  });

  it(' dispara r o evento "nova-mensagem" e tem de retornar status 201 vaidado', async () => {
    
    const spyEmit = jest.spyOn(chatEmitter, 'emit') as unknown as jest.SpyInstance<
      boolean,
      ['nova-mensagem', MensagemChat]
    >;

    const mockRequest = new Request('http://localhost:3000/api/chat/enviar', {
      method: 'POST',
      body: JSON.stringify({ utilizador: 'Mauro', texto: 'Teste de integração' }),
    });

    const response = await POST(mockRequest);
    const data = (await response.json()) as { sucesso: boolean };

    expect(response.status).toBe(201);
    expect(data.sucesso).toBe(true);
    expect(spyEmit).toHaveBeenCalledWith('nova-mensagem', expect.objectContaining({
      utilizador: 'Mauro',
      texto: 'Teste de integração'
    }));
  });
/*
  it('400 retorno', async () => {
    const mockRequest = new Request('http://localhost:3000/api/chat/enviar', {
      method: 'POST',
      body: JSON.stringify({ utilizador: 'Mauro', texto: '   ' }),
    });

    const response = await POST(mockRequest);
    const data = (await response.json()) as { erro: string };

    expect(response.status).toBe(400);
    expect(data.erro).toBe('Mensagem vazia');
  });*/
});
