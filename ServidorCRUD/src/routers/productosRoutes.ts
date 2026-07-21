import { IncomingMessage, ServerResponse } from 'http';
import { ProductosController } from '../controllers/productosController';
import { parseRequestBody } from '../utils/bodyParser';
import { Producto } from '../models/producto.model';

export const handleProductosRoutes = async (
  req: IncomingMessage,
  res: ServerResponse,
  urlPath: string,
  method: string
): Promise<boolean> => {
  
  // GET /productos
  if (urlPath === '/productos' && method === 'GET') {

    const result = ProductosController.getAll();
    res.writeHead(result.status);
    res.end(JSON.stringify(result.data));
    return true;
  }

  // GET /productos/:id
  if (urlPath.startsWith('/productos/') && method === 'GET') {
    
    const id = urlPath.split('/')[2];
    const result = ProductosController.getById(id);
    res.writeHead(result.status);
    res.end(JSON.stringify(result.data));
    return true;
  }

  // POST /productos
  if (urlPath === '/productos' && method === 'POST') {
    try {

      const body = await parseRequestBody<Partial<Producto>>(req);
      const result = ProductosController.create(body);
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

  // PUT /productos/:id
  if (urlPath.startsWith('/productos/') && method === 'PUT') {
    const id = urlPath.split('/')[2];
    try {

      const body = await parseRequestBody<Partial<Producto>>(req);
      const result = ProductosController.update(id, body);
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

  // DELETE /productos/:id
  if (urlPath.startsWith('/productos/') && method === 'DELETE') {
    const id = urlPath.split('/')[2];
    const result = ProductosController.delete(id);
    res.writeHead(result.status);
    res.end(JSON.stringify(result.data));
    return true;
  }

  return false;
};