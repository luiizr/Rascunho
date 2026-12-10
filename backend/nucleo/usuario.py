def dados_do_usuario(usuario):
    """Dados do usuário logado que o front-end recebe nas respostas de sessão."""
    return {"nome": usuario.first_name, "email": usuario.email}
