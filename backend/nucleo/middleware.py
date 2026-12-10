class SemCacheNaApiMiddleware:
    """
    Impede que respostas da API sejam guardadas em cache.

    O front-end repassa /api/* para esta API usando um rewrite da Vercel,
    e a Vercel pode guardar em cache respostas de rewrites externos.
    Como as respostas da API são pessoais e mudam o tempo todo, toda
    resposta em /api/ sai marcada como privada e sem cache.
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        if request.path.startswith("/api/"):
            response["Cache-Control"] = "private, no-store"
        return response
