/**
 * ============================================================
 * TASK APP - Frontend JavaScript (ES6+ / Vanilla)
 * Consome a API REST do Spring Boot via fetch()
 * ============================================================
 */

const API_URL = '/api/tasks';

// ==================== Estado da Aplicação ====================
let tasks = [];
let currentFilter = 'all';

// ==================== Elementos DOM ====================
const taskForm = document.getElementById('taskForm');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const taskListEl = document.getElementById('taskList');
const loadingEl = document.getElementById('loading');
const emptyStateEl = document.getElementById('emptyState');
const btnSubmit = document.getElementById('btnSubmit');
const totalCountEl = document.getElementById('totalCount');
const pendingCountEl = document.getElementById('pendingCount');
const doneCountEl = document.getElementById('doneCount');

// ==================== Inicialização ====================
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    setupEventListeners();
});

function setupEventListeners() {
    // Formulário de criação
    taskForm.addEventListener('submit', handleCreateTask);

    // Filtros
    document.querySelectorAll('.btn-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTasks();
        });
    });
}

// ==================== API Functions ====================

/**
 * GET /api/tasks - Carrega todas as tasks
 */
async function loadTasks() {
    try {
        showLoading(true);
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao carregar tasks');
        tasks = await response.json();
        renderTasks();
    } catch (error) {
        console.error('Erro ao carregar tasks:', error);
        showToast('Erro ao carregar tarefas. Verifique se o servidor está rodando.', 'error');
    } finally {
        showLoading(false);
    }
}

/**
 * POST /api/tasks - Cria uma nova task
 */
async function createTask(taskData) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || 'Erro ao criar task');
    }

    return await response.json();
}

/**
 * PATCH /api/tasks/{id}/toggle - Alterna o status de conclusão
 */
async function toggleTask(id) {
    const response = await fetch(`${API_URL}/${id}/toggle`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' }
    });

    if (!response.ok) throw new Error('Erro ao atualizar task');
    return await response.json();
}

/**
 * DELETE /api/tasks/{id} - Remove uma task
 */
async function deleteTask(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) throw new Error('Erro ao deletar task');
    return true;
}

// ==================== Event Handlers ====================

/**
 * Handler do formulário de criação
 */
async function handleCreateTask(e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    if (!title) {
        titleInput.focus();
        return;
    }

    try {
        setSubmitLoading(true);
        const newTask = await createTask({ title, description, completed: false });
        tasks.unshift(newTask);
        renderTasks();
        taskForm.reset();
        titleInput.focus();
        showToast('Tarefa criada com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao criar task:', error);
        showToast('Erro ao criar tarefa. Tente novamente.', 'error');
    } finally {
        setSubmitLoading(false);
    }
}

/**
 * Handler para alternar status de conclusão
 */
async function handleToggleTask(id) {
    try {
        const updated = await toggleTask(id);
        const index = tasks.findIndex(t => t.id === id);
        if (index !== -1) {
            tasks[index] = updated;
            renderTasks();
        }
        showToast(updated.completed ? 'Tarefa concluída! ✅' : 'Tarefa reaberta! 🔄', 'success');
    } catch (error) {
        console.error('Erro ao alternar status:', error);
        showToast('Erro ao atualizar tarefa.', 'error');
    }
}

/**
 * Handler para deletar task
 */
async function handleDeleteTask(id) {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) return;

    try {
        await deleteTask(id);
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
        showToast('Tarefa excluída com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao deletar task:', error);
        showToast('Erro ao excluir tarefa.', 'error');
    }
}

// ==================== Rendering ====================

/**
 * Renderiza a lista de tasks com base no filtro atual
 */
function renderTasks() {
    const filtered = getFilteredTasks();

    updateStats();

    if (filtered.length === 0) {
        taskListEl.innerHTML = '';
        emptyStateEl.style.display = 'block';
        return;
    }

    emptyStateEl.style.display = 'none';
    taskListEl.innerHTML = filtered.map(task => createTaskHTML(task)).join('');

    // Bind events nos elementos renderizados
    taskListEl.querySelectorAll('.task-checkbox').forEach(btn => {
        btn.addEventListener('click', () => handleToggleTask(Number(btn.dataset.id)));
    });

    taskListEl.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => handleDeleteTask(Number(btn.dataset.id)));
    });
}

/**
 * Gera o HTML de um item de task
 */
function createTaskHTML(task) {
    const completedClass = task.completed ? 'completed' : '';
    const checkedClass = task.completed ? 'checked' : '';
    const checkmark = task.completed ? '✓' : '';
    const dateStr = formatDate(task.createdAt);
    const statusBadge = task.completed
        ? '<span style="color: var(--success);">✅ Concluída</span>'
        : '<span style="color: var(--warning);">⏳ Pendente</span>';

    const descriptionHTML = task.description
        ? `<p class="task-description">${escapeHtml(task.description)}</p>`
        : '';

    return `
        <div class="task-item ${completedClass}" data-id="${task.id}">
            <button class="task-checkbox ${checkedClass}" data-id="${task.id}" title="Alternar conclusão">
                ${checkmark}
            </button>
            <div class="task-content">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                ${descriptionHTML}
                <div class="task-meta">
                    ${statusBadge} &nbsp;·&nbsp; ${dateStr}
                </div>
            </div>
            <div class="task-actions">
                <button class="btn-icon btn-delete" data-id="${task.id}" title="Excluir tarefa">
                    🗑️
                </button>
            </div>
        </div>
    `;
}

/**
 * Filtra as tasks pelo filtro ativo
 */
function getFilteredTasks() {
    switch (currentFilter) {
        case 'pending':
            return tasks.filter(t => !t.completed);
        case 'completed':
            return tasks.filter(t => t.completed);
        default:
            return tasks;
    }
}

/**
 * Atualiza os contadores de estatísticas
 */
function updateStats() {
    const total = tasks.length;
    const done = tasks.filter(t => t.completed).length;
    const pending = total - done;

    totalCountEl.textContent = total;
    pendingCountEl.textContent = pending;
    doneCountEl.textContent = done;
}

// ==================== Utilidades ====================

/**
 * Mostra/esconde o loading spinner
 */
function showLoading(show) {
    loadingEl.style.display = show ? 'flex' : 'none';
}

/**
 * Alterna estado de loading no botão de submit
 */
function setSubmitLoading(loading) {
    const btnText = btnSubmit.querySelector('.btn-text');
    const btnLoading = btnSubmit.querySelector('.btn-loading');
    btnSubmit.disabled = loading;
    btnText.style.display = loading ? 'none' : 'inline';
    btnLoading.style.display = loading ? 'inline' : 'none';
}

/**
 * Exibe uma notificação toast
 */
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMessage');

    toastMsg.textContent = message;
    toast.className = `toast ${type}`;
    toast.style.display = 'block';

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.style.display = 'none';
    }, 3500);
}

/**
 * Formata data ISO para exibição amigável
 */
function formatDate(dateStr) {
    if (!dateStr) return '';
    try {
        const date = new Date(dateStr);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch {
        return dateStr;
    }
}

/**
 * Escapa caracteres HTML para prevenir XSS
 */
function escapeHtml(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, char => map[char]);
}
