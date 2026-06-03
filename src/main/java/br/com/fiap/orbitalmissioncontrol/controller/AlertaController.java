package br.com.fiap.orbitalmissioncontrol.controller;

import br.com.fiap.orbitalmissioncontrol.model.Alerta;
import br.com.fiap.orbitalmissioncontrol.repository.AlertaRepository;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/alertas")
@CrossOrigin(origins = "*")
public class AlertaController {

    private final AlertaRepository alertaRepository;

    public AlertaController(AlertaRepository alertaRepository) {
        this.alertaRepository = alertaRepository;
    }

    @GetMapping
    public List<Alerta> listar() {
        return alertaRepository.findAll();
    }

    @PostMapping
    public Alerta cadastrar(@RequestBody @Valid Alerta alerta) {
        return alertaRepository.save(alerta);
    }
}