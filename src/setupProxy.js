import { createProxyMiddleware } from 'http-proxy-middleware';

export default function(app) {
  app.use(
    createProxyMiddleware('/**', {
      target: 'http://localhost:5173', // your app's URL, or the backend API URL
      changeOrigin: true,
      onProxyRes: (proxyRes) => {
        proxyRes.headers['Cross-Origin-Opener-Policy'] = 'same-origin';
        proxyRes.headers['Cross-Origin-Embedder-Policy'] = 'require-corp';
      }
    })
  );
}
