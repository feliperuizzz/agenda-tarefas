package com.projetoAgendaTarefas.demo.repositorio;

import com.projetoAgendaTarefas.demo.model.Tarefa;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface TarefaRepositorio extends JpaRepository<Tarefa, Long> {
    List<Tarefa> findByConcluida(boolean concluida);
    void deleteByConcluidaTrue();

    @Modifying
    @Transactional
    @Query("UPDATE Tarefa t SET t.concluida = ?1")
    void atualizarTodasConcluida(boolean concluida);
}
