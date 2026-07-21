import { IncomingMessage } from 'http';

export const parseRequestBody = <T>(req: IncomingMessage): Promise<T> => {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      if (!body) {
        return resolve({} as T);
      }
      try {
        const parsed = JSON.parse(body);
        resolve(parsed);
      } catch (error) {
        reject(new Error('JSON_INVALIDO'));
      }
    });

    req.on('error', (err) => {
      reject(err);
    });
  });
};