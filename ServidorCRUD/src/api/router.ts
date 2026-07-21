import { IncomingMessage, ServerResponse } from 'http';
import { handleProductosRoutes } from '../routers/productosRoutes';
import { handleClientesRoutes } from '../routers/clientesRoutes';

export const mainRouter = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
  const method = req.method || 'GET';
  
  const fullUrl = req.url || '/';
  const urlPath = fullUrl.split('?')[0];

  // Productos
  const handledByProductos = await handleProductosRoutes(req, res, urlPath, method);
  if (handledByProductos) return;

  // Clientes
  const handledByClientes = await handleClientesRoutes(req, res, urlPath, method);
  if (handledByClientes) return;

  
  if (urlPath === '/productos' || urlPath === '/clientes') {
    res.writeHead(405);
    res.end(JSON.stringify({ error: `Método ${method} no permitido para esta ruta` }));
    return;
  }

  // Ruta Inexistente (404)
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
};