package br.com.fiap.orbitalmissioncontrol.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
public class EventoOperacional {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String tipo;

    @NotBlank
    private String descricao;

    @NotBlank
    private String responsavel;

    private LocalDateTime dataHora = LocalDateTime.now();
}
