import { IncomingMessage, ServerResponse } from 'http';
import { handleProductosRoutes } from '../routers/productosRoutes';

export const mainRouter = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
  const method = req.method || 'GET';

  const fullUrl = req.url || '/';
  const urlPath = fullUrl.split('?')[0];

  const handledByProductos = await handleProductosRoutes(req, res, urlPath, method);
  if (handledByProductos) return;


  if (urlPath === '/productos' || urlPath === '/clientes') {
    res.writeHead(405);
    res.end(JSON.stringify({ error: `Método ${method} no permitido para esta ruta` }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
};