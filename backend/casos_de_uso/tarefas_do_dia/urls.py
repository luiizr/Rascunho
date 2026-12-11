from django.urls import path

from . import views

urlpatterns = [
    path("tarefas/", views.TarefasView.as_view(), name="tarefas"),
    path("tarefas/<int:pk>/", views.TarefaView.as_view(), name="tarefa"),
    path("tarefas/<int:pk>/concluir/", views.ConcluirView.as_view(), name="concluir-tarefa"),
    path("tarefas/<int:pk>/desfazer/", views.DesfazerConclusaoView.as_view(), name="desfazer-conclusao"),
    path("habitos/", views.HabitosView.as_view(), name="habitos"),
]
