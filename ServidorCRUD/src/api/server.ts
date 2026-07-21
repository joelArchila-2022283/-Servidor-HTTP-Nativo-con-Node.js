import http from 'http';
import { mainRouter } from './router';

const PORT = 3000;

export const createServer = () => {
  const server = http.createServer((req, res) => {

    res.setHeader('Content-Type', 'application/json');


    mainRouter(req, res);
  });

  return {
    start: () => {
      server.listen(PORT, () => {
        console.log(`=================================`);
        console.log(`Servidor escuchando en puerto ${PORT}`);
        console.log(`http://localhost:${PORT}`);
        console.log(`=================================`);
      });
    }
  };
};