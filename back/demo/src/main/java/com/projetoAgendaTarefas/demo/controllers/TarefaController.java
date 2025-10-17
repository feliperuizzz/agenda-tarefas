package com.projetoAgendaTarefas.demo.controllers;

import com.projetoAgendaTarefas.demo.model.Tarefa;
import com.projetoAgendaTarefas.demo.repositorio.TarefaRepositorio;
import  org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tarefas")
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
}
