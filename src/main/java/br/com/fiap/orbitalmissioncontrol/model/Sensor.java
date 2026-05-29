package br.com.fiap.orbitalmissioncontrol.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
public class Sensor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String nome;

    @NotBlank
    private String tipo;

    @NotBlank
    private String unidadeMedida;

    @NotNull
    private Double valorAtual;

    @NotBlank
    private String status;

    private LocalDateTime dataLeitura = LocalDateTime.now();
}