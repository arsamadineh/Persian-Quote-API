import type { Engine } from 'tigh';

/**
 * موتور /api را به مسیرهای App Router وصل می‌کند.
 * خطای مسیر ناشناخته به همان شکل قدیمی /api برمی‌گردد تا کلاینت‌های موجود تغییری نبینند.
 */
export function createNextHandler(engine: Engine) {
  return async function handleRequest(request: Request): Promise<Response> {
    const response = await engine.fetch(request);
    const isUnknownRoute =
      response.status === 404 &&
      response.headers.get('content-type')?.startsWith('application/problem+json');
    if (!isUnknownRoute) return response;

    const headers = new Headers(response.headers);
    headers.set('content-type', 'application/json');
    const body = request.method === 'HEAD'
      ? null
      : JSON.stringify({ error: 'Not Found', message: 'Route not found' });
    return new Response(body, { status: 404, headers });
  };
}
