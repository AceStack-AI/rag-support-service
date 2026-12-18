function json(response, value, status = 200) {
    response.writeHead(status, { 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store' });
    response.end(JSON.stringify(value));
}

export function httpHandler(service) {
    return (request, response) => {
        const url = new URL(request.url, 'http://127.0.0.1');
        if (request.method === 'GET' && url.pathname === '/health') return json(response, service.report());
        if (request.method === 'GET' && url.pathname === '/answer') {
            try {
                return json(response, service.answer(url.searchParams.get('q'), url.searchParams.get('audience') ?? 'public'));
            } catch (error) {
                if (error instanceof TypeError) return json(response, { error:error.message }, 400);
                return json(response, { error:'The query could not run.' }, 500);
            }
        }
        return json(response, { error:'Unknown route' }, 404);
    };
}
