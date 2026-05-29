package br.com.fiap.orbitalmissioncontrol.repository;

import br.com.fiap.orbitalmissioncontrol.model.Sensor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SensorRepository extends JpaRepository<Sensor, Long> {
}