'use client';

import React, { useState } from 'react';
import { Task } from '../../../types/task';
import ApiService from '../../../lib/api';

interface TaskCardProps {
  task: Task;
  onTaskUpdated: (updatedTask: Task) => void;
  onTaskDeleted: (taskId: number) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onTaskUpdated, onTaskDeleted }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleToggleComplete = async () => {
    try {
      const updatedTask = await ApiService.updateTask(task.id, {
        completed: !task.completed
      });
      onTaskUpdated(updatedTask);
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task');
    }
  };

  const handleDeleteClick = () => {
    setShowConfirmDialog(true);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      await ApiService.deleteTask(task.id);
      onTaskDeleted(task.id);
      setShowConfirmDialog(false);
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task');
      setShowConfirmDialog(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setShowConfirmDialog(false);
  };

  // Determine the background color based on completion status
  const cardBgColor = task.completed ? 'bg-[#90EE90]' : 'bg-white';
  const priorityColor = task.priority === 'high'
    ? 'text-red-600'
    : task.priority === 'medium'
      ? 'text-yellow-600'
      : 'text-green-600';

  return (
    <div className={`${cardBgColor} rounded-lg border border-[#A0522D] p-4 mb-3 shadow-sm`}>
      <div className="flex justify-between items-start">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggleComplete}
            className="mr-3 h-5 w-5 text-[#4682B4] rounded focus:ring-[#4682B4]"
          />
          <div>
            <h3 className={`font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className={`mt-1 text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-600'}`}>
                {task.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${priorityColor} bg-gray-100`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
          {task.category && (
            <span className="text-xs text-gray-500 mt-1">{task.category}</span>
          )}
        </div>
      </div>

      <div className="mt-3 flex justify-between items-center text-xs text-gray-500">
        <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
        <div className="flex space-x-2">
          <button
            onClick={handleDeleteClick}
            className="text-red-500 hover:text-red-700 text-sm"
            disabled={isDeleting}
          >
            Delete
          </button>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">Confirm Deletion</h3>
            <p className="mb-4">Are you sure you want to delete "{task.title}"?</p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={handleCancelDelete}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 disabled:opacity-50"
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskCard;