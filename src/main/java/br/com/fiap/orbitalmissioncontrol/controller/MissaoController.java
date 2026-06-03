package br.com.fiap.orbitalmissioncontrol.controller;

import br.com.fiap.orbitalmissioncontrol.repository.AlertaRepository;
import br.com.fiap.orbitalmissioncontrol.repository.EventoOperacionalRepository;
import br.com.fiap.orbitalmissioncontrol.repository.ModuloComputacionalRepository;
import br.com.fiap.orbitalmissioncontrol.repository.SensorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/missao")
@CrossOrigin(origins = "*")
public class MissaoController {

    private final SensorRepository sensorRepository;
    private final AlertaRepository alertaRepository;
    private final EventoOperacionalRepository eventoOperacionalRepository;
    private final ModuloComputacionalRepository moduloComputacionalRepository;

    public MissaoController(
            SensorRepository sensorRepository,
            AlertaRepository alertaRepository,
            EventoOperacionalRepository eventoOperacionalRepository,
            ModuloComputacionalRepository moduloComputacionalRepository
    ) {
        this.sensorRepository = sensorRepository;
        this.alertaRepository = alertaRepository;
        this.eventoOperacionalRepository = eventoOperacionalRepository;
        this.moduloComputacionalRepository = moduloComputacionalRepository;
    }

    @GetMapping("/status")
    public Map<String, Object> statusMissao() {
        Map<String, Object> status = new HashMap<>();

        long quantidadeAlertas = alertaRepository.count();

        status.put("statusMissao", quantidadeAlertas > 0 ? "ATENÇÃO" : "OPERACIONAL");
        status.put("quantidadeSensores", sensorRepository.count());
        status.put("quantidadeAlertas", quantidadeAlertas);
        status.put("quantidadeEventos", eventoOperacionalRepository.count());
        status.put("quantidadeModulos", moduloComputacionalRepository.count());

        return status;
    }
}