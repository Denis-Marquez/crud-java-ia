package com.exemplo.app.repository;

import com.exemplo.app.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repositório JPA para a entidade Task.
 * Fornece operações CRUD prontas + queries customizadas.
 */
@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    /**
     * Busca tasks pelo status de conclusão.
     */
    List<Task> findByCompleted(Boolean completed);

    /**
     * Busca tasks cujo título contenha o texto informado (case-insensitive).
     */
    List<Task> findByTitleContainingIgnoreCase(String title);

    /**
     * Retorna todas as tasks ordenadas pela data de criação (mais recentes primeiro).
     */
    List<Task> findAllByOrderByCreatedAtDesc();
}
