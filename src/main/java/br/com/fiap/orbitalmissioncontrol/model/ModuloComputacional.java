package br.com.fiap.orbitalmissioncontrol.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
@Entity
public class ModuloComputacional {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String nome;

    @NotBlank
    private String funcao;

    @NotBlank
    private String status;

    @NotNull
    private Double temperatura;

    @NotNull
    private Double consumoEnergia;
}