package br.com.fiap.orbitalmissioncontrol.repository;

import br.com.fiap.orbitalmissioncontrol.model.EventoOperacional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventoOperacionalRepository extends JpaRepository<EventoOperacional, Long> {
}