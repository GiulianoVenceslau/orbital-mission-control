package br.com.fiap.orbitalmissioncontrol.controller;

import br.com.fiap.orbitalmissioncontrol.model.Sensor;
import br.com.fiap.orbitalmissioncontrol.repository.SensorRepository;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sensores")
@CrossOrigin(origins = "*")
public class SensorController {

    private final SensorRepository sensorRepository;

    public SensorController(SensorRepository sensorRepository) {
        this.sensorRepository = sensorRepository;
    }

    @GetMapping
    public List<Sensor> listar() {
        return sensorRepository.findAll();
    }

    @PostMapping
    public Sensor cadastrar(@RequestBody @Valid Sensor sensor) {
        return sensorRepository.save(sensor);
    }
}