package com.exemplo.app.service;

import com.exemplo.app.model.Task;
import com.exemplo.app.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * Camada de serviço responsável pela lógica de negócio das Tasks.
 */
@Service
@RequiredArgsConstructor
@Transactional
public class TaskService {

    private final TaskRepository taskRepository;

    /**
     * Retorna todas as tasks ordenadas por data de criação (desc).
     */
    @Transactional(readOnly = true)
    public List<Task> findAll() {
        return taskRepository.findAllByOrderByCreatedAtDesc();
    }

    /**
     * Busca uma task pelo ID.
     */
    @Transactional(readOnly = true)
    public Optional<Task> findById(Long id) {
        return taskRepository.findById(id);
    }

    /**
     * Cria uma nova task.
     */
    public Task create(Task task) {
        task.setId(null); // garante que é uma criação
        task.setCompleted(task.getCompleted() != null ? task.getCompleted() : false);
        return taskRepository.save(task);
    }

    /**
     * Atualiza uma task existente.
     */
    public Optional<Task> update(Long id, Task updatedTask) {
        return taskRepository.findById(id).map(existing -> {
            existing.setTitle(updatedTask.getTitle());
            existing.setDescription(updatedTask.getDescription());
            existing.setCompleted(updatedTask.getCompleted());
            return taskRepository.save(existing);
        });
    }

    /**
     * Alterna o status de conclusão de uma task (toggle).
     */
    public Optional<Task> toggleCompleted(Long id) {
        return taskRepository.findById(id).map(task -> {
            task.setCompleted(!task.getCompleted());
            return taskRepository.save(task);
        });
    }

    /**
     * Remove uma task pelo ID.
     */
    public boolean delete(Long id) {
        if (taskRepository.existsById(id)) {
            taskRepository.deleteById(id);
            return true;
        }
        return false;
    }

    /**
     * Busca tasks por status de conclusão.
     */
    @Transactional(readOnly = true)
    public List<Task> findByCompleted(Boolean completed) {
        return taskRepository.findByCompleted(completed);
    }

    /**
     * Busca tasks por título.
     */
    @Transactional(readOnly = true)
    public List<Task> searchByTitle(String title) {
        return taskRepository.findByTitleContainingIgnoreCase(title);
    }
}
