'use client';

import React, { useState, useEffect } from 'react';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import TaskFilters from './components/TaskFilters';
import { Task } from '../../types/task';
import ApiService from '../../lib/api';

const TasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    category: '',
    sort: ''
  });

  // Load tasks from API
  useEffect(() => {
    loadTasks();
  }, []);

  // Reload tasks when filters change
  useEffect(() => {
    loadTasks();
  }, [filters]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const tasksData = await ApiService.getTasks(filters);
      setTasks(tasksData);
    } catch (error) {
      console.error('Error loading tasks:', error);
      alert('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleTaskSubmit = (task: Task) => {
    if (editingTask) {
      // Update existing task in the list
      setTasks(prevTasks => prevTasks.map(t => t.id === task.id ? task : t));
    } else {
      // Add new task to the list
      setTasks(prevTasks => [task, ...prevTasks]);
    }
    setShowForm(false);
    setEditingTask(null);
  };

  const handleTaskCancel = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleTaskUpdated = (updatedTask: Task) => {
    setTasks(prevTasks => prevTasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleTaskDeleted = (taskId: number) => {
    setTasks(prevTasks => prevTasks.filter(t => t.id !== taskId));
  };

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5DC] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4682B4] mx-auto"></div>
          <p className="mt-4 text-[#4682B4]">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5DC] py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[#4682B4]">Todo List</h1>
          <button
            onClick={handleAddTask}
            className="bg-[#4682B4] text-white px-4 py-2 rounded-md hover:bg-[#5a9bd5] transition-colors"
          >
            Add Task
          </button>
        </div>

        <TaskFilters onFilterChange={handleFilterChange} />

        {showForm && (
          <TaskForm
            task={editingTask || undefined}
            onSubmit={handleTaskSubmit}
            onCancel={handleTaskCancel}
          />
        )}

        {tasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tasks found</p>
            {!filters.search && !filters.status && !filters.priority && !filters.category && (
              <button
                onClick={handleAddTask}
                className="mt-4 bg-[#4682B4] text-white px-4 py-2 rounded-md hover:bg-[#5a9bd5] transition-colors"
              >
                Create your first task
              </button>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-4">
              <p className="text-gray-600">
                Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div>
              {tasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onTaskUpdated={handleTaskUpdated}
                  onTaskDeleted={handleTaskDeleted}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TasksPage;