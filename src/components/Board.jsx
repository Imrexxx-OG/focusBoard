import React, { useState } from 'react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import TaskCard from './TaskCard.jsx';
import ProgressBar from './ProgressBar.jsx';

const Board = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Set up Vite project', description: 'Initial setup', priority: 'high', deadline: '2025-09-07', completed: false },
    { id: 2, title: 'Design task cards', description: 'UI for cards', priority: 'medium', deadline: '2025-09-10', completed: true },
    { id: 3, title: 'Add drag/drop', description: 'Implement DnD', priority: 'low', deadline: '2025-09-12', completed: false },
  ]);

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setTasks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const addTask = () => {
    const maxId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) : 0;
    const newId = maxId + 1;
    setTasks([...tasks, { id: newId, title: 'New Task', description: '', priority: 'medium', deadline: '', completed: false }]);
  };

  return (
    <div className="board">
      <h1>FocusBoard</h1>
      {totalTasks > 0 && <ProgressBar completedTasks={completedTasks} totalTasks={totalTasks} />}
      {totalTasks === 0 && <p style={{ textAlign: 'center', color: 'var(--text-color)', fontStyle: 'italic' }}>No tasks yet—add one to start building XP! 🎮</p>}
      
      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis]}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minHeight: '200px' }}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onUpdate={updateTask} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button
        onClick={addTask}
        style={{
          padding: '10px 20px',
          background: 'var(--accent-color)',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginTop: '20px'
        }}
        aria-label="Add new task"
      >
        + Add Task
      </button>
    </div>
  );
};

export default Board;