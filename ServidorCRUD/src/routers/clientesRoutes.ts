import { IncomingMessage, ServerResponse } from 'http';
import { ClientesController } from '../controllers/clientesController';
import { parseRequestBody } from '../utils/bodyParser';
import { Cliente } from '../models/cliente.model';

export const handleClientesRoutes = async (
  req: IncomingMessage,
  res: ServerResponse,
  urlPath: string,
  method: string
): Promise<boolean> => {
  
  // GET /clientes
  if (urlPath === '/clientes' && method === 'GET') {
    const result = ClientesController.getAll();
    res.writeHead(result.status);
    res.end(JSON.stringify(result.data));
    return true;
  }

  // GET /clientes/:id
  if (urlPath.startsWith('/clientes/') && method === 'GET') {
    const id = urlPath.split('/')[2];
    const result = ClientesController.getById(id);
    res.writeHead(result.status);
    res.end(JSON.stringify(result.data));
    return true;
  }

  // POST /clientes
  if (urlPath === '/clientes' && method === 'POST') {
    try {

      const body = await parseRequestBody<Partial<Cliente>>(req);
      const result = ClientesController.create(body);
      res.writeHead(result.status);
      res.end(JSON.stringify(result.data));

    } catch (error: any) {

      if (error.message === 'JSON_INVALIDO') {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Formato JSON inválido' }));

      } else {
        
        res.writeHead(500);
        res.end(JSON.stringify({ error: 'Error interno del servidor' }));
      }
    }
    return true;
  }

  // PUT /clientes/:id
  if (urlPath.startsWith('/clientes/') && method === 'PUT') {
    const id = urlPath.split('/')[2];
    try {

      const body = await parseRequestBody<Partial<Cliente>>(req);
      const result = ClientesController.update(id, body);
      res.writeHead(result.status);
      res.end(JSON.stringify(result.data));

    } catch (error: any) {

      if (error.message === 'JSON_INVALIDO') {

        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Formato JSON inválido' }));

      } else {

        res.writeHead(500);
        res.end(JSON.stringify({ error: 'Error interno del servidor' }));
      }
    }
    return true;
  }

  // DELETE /clientes/:id
  if (urlPath.startsWith('/clientes/') && method === 'DELETE') {
    const id = urlPath.split('/')[2];
    const result = ClientesController.delete(id);
    res.writeHead(result.status);
    res.end(JSON.stringify(result.data));
    return true;
  }

  return false;
};