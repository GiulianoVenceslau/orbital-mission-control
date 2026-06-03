package br.com.fiap.orbitalmissioncontrol.controller;

import br.com.fiap.orbitalmissioncontrol.model.EventoOperacional;
import br.com.fiap.orbitalmissioncontrol.repository.EventoOperacionalRepository;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/eventos")
@CrossOrigin(origins = "*")
public class EventoOperacionalController {

    private final EventoOperacionalRepository eventoOperacionalRepository;

    public EventoOperacionalController(EventoOperacionalRepository eventoOperacionalRepository) {
        this.eventoOperacionalRepository = eventoOperacionalRepository;
    }

    @GetMapping
    public List<EventoOperacional> listar() {
        return eventoOperacionalRepository.findAll();
    }

    @PostMapping
    public EventoOperacional cadastrar(@RequestBody @Valid EventoOperacional eventoOperacional) {
        return eventoOperacionalRepository.save(eventoOperacional);
    }
}