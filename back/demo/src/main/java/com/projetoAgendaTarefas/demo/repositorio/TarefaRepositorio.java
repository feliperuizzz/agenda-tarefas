package com.projetoAgendaTarefas.demo.repositorio;

import com.projetoAgendaTarefas.demo.model.Tarefa;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TarefaRepositorio extends JpaRepository<Tarefa, Long> {
}
