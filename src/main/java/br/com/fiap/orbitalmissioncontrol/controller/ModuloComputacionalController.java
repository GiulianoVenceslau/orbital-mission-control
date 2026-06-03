package br.com.fiap.orbitalmissioncontrol.controller;

import br.com.fiap.orbitalmissioncontrol.model.ModuloComputacional;
import br.com.fiap.orbitalmissioncontrol.repository.ModuloComputacionalRepository;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/modulos")
@CrossOrigin(origins = "*")
public class ModuloComputacionalController {

    private final ModuloComputacionalRepository moduloComputacionalRepository;

    public ModuloComputacionalController(ModuloComputacionalRepository moduloComputacionalRepository) {
        this.moduloComputacionalRepository = moduloComputacionalRepository;
    }

    @GetMapping
    public List<ModuloComputacional> listar() {
        return moduloComputacionalRepository.findAll();
    }

    @PostMapping
    public ModuloComputacional cadastrar(@RequestBody @Valid ModuloComputacional moduloComputacional) {
        return moduloComputacionalRepository.save(moduloComputacional);
    }
}