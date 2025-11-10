package com.projetoAgendaTarefas.demo.controllers;

import com.projetoAgendaTarefas.demo.model.Tarefa;
import com.projetoAgendaTarefas.demo.repositorio.TarefaRepositorio;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import  org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tarefas")
@CrossOrigin(origins = "*")
public class TarefaController {

    private final TarefaRepositorio tarefaRepositorio;

    public  TarefaController(TarefaRepositorio tarefaRepositorio) {
        this.tarefaRepositorio = tarefaRepositorio;
    }

    @GetMapping
    public List<Tarefa> listarTodas() {
        return tarefaRepositorio.findAll();
    }

    @PostMapping
    public Tarefa criarTarefa(@RequestBody Tarefa novaTarefa) {
        return tarefaRepositorio.save(novaTarefa);
    }

    @PutMapping("/{id}")
    public Tarefa atualizarTarefa(@PathVariable Long id, @RequestBody Tarefa tarefaAtualizada) {
        return tarefaRepositorio.findById(id)
                .map(tarefaExistente -> {
                    tarefaExistente.setDescricao(tarefaAtualizada.getDescricao());
                    tarefaExistente.setConcluida(tarefaAtualizada.isConcluida());
                    tarefaExistente.setPrioridade(tarefaAtualizada.getPrioridade());


                    return tarefaRepositorio.save(tarefaExistente);
                })

                .orElse(null);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(code = org.springframework.http.HttpStatus.NO_CONTENT)
    public void excluirTarefa(@PathVariable Long id) {
        if (!tarefaRepositorio.existsById(id)) {

        } tarefaRepositorio.deleteById(id);
    }

    @Transactional
    @DeleteMapping("/concluidas")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluirConcluidas() {
        tarefaRepositorio.deleteByConcluidaTrue();
    }

    @Transactional
    @PutMapping("/marcar-todas-concluidas")
    @ResponseStatus(HttpStatus.OK)
    public void marcarTodasConcluidas () {
        tarefaRepositorio.atualizarTodasConcluida(true);
    }
}

