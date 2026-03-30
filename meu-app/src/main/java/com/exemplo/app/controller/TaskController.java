package com.exemplo.app.controller;

import com.exemplo.app.model.Task;
import com.exemplo.app.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller para operações CRUD da entidade Task.
 * Base URL: /api/tasks
 */
@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@Tag(name = "Tasks", description = "API para gerenciamento de tarefas")
@CrossOrigin(origins = "*")
public class TaskController {

    private final TaskService taskService;

    // ==================== GET ====================

    @GetMapping
    @Operation(summary = "Listar todas as tasks", description = "Retorna todas as tasks ordenadas por data de criação (mais recentes primeiro)")
    @ApiResponse(responseCode = "200", description = "Lista de tasks retornada com sucesso")
    public ResponseEntity<List<Task>> getAllTasks() {
        return ResponseEntity.ok(taskService.findAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar task por ID", description = "Retorna uma task específica pelo seu ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Task encontrada"),
        @ApiResponse(responseCode = "404", description = "Task não encontrada")
    })
    public ResponseEntity<Task> getTaskById(
            @Parameter(description = "ID da task") @PathVariable Long id) {
        return taskService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ==================== POST ====================

    @PostMapping
    @Operation(summary = "Criar nova task", description = "Cria uma nova task com título e descrição")
    @ApiResponses({
        @ApiResponse(responseCode = "201", description = "Task criada com sucesso"),
        @ApiResponse(responseCode = "400", description = "Dados inválidos")
    })
    public ResponseEntity<Task> createTask(@Valid @RequestBody Task task) {
        Task created = taskService.create(task);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // ==================== PUT ====================

    @PutMapping("/{id}")
    @Operation(summary = "Atualizar task", description = "Atualiza todos os campos de uma task existente")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Task atualizada com sucesso"),
        @ApiResponse(responseCode = "404", description = "Task não encontrada")
    })
    public ResponseEntity<Task> updateTask(
            @Parameter(description = "ID da task") @PathVariable Long id,
            @Valid @RequestBody Task task) {
        return taskService.update(id, task)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ==================== PATCH ====================

    @PatchMapping("/{id}/toggle")
    @Operation(summary = "Alternar status de conclusão", description = "Inverte o campo 'completed' da task (true ↔ false)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Status alternado com sucesso"),
        @ApiResponse(responseCode = "404", description = "Task não encontrada")
    })
    public ResponseEntity<Task> toggleTaskCompleted(
            @Parameter(description = "ID da task") @PathVariable Long id) {
        return taskService.toggleCompleted(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ==================== DELETE ====================

    @DeleteMapping("/{id}")
    @Operation(summary = "Deletar task", description = "Remove permanentemente uma task pelo ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Task deletada com sucesso"),
        @ApiResponse(responseCode = "404", description = "Task não encontrada")
    })
    public ResponseEntity<Map<String, String>> deleteTask(
            @Parameter(description = "ID da task") @PathVariable Long id) {
        if (taskService.delete(id)) {
            return ResponseEntity.ok(Map.of("message", "Task deletada com sucesso", "id", id.toString()));
        }
        return ResponseEntity.notFound().build();
    }
}
