import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const TaskCard = ({ task, onUpdate }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: task.id });

  const { id, title, description, priority, deadline, completed } = task;
  const priorityColor = {
    low: 'var(--priority-low)',
    medium: 'var(--priority-medium)',
    high: 'var(--priority-high)'
  };

  // Merge dnd-kit style with our custom styles
  const mergedStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 999 : 'auto',
    background: 'var(--card-bg)',
    border: `2px solid ${priorityColor[priority]}`,
    boxShadow: isDragging ? '0 4px 8px rgba(0,0,0,0.3)' : 'var(--shadow)',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '10px',
    cursor: isDragging ? 'grabbing' : 'default', // Changes to grabbing during drag
    userSelect: isDragging ? 'none' : 'auto', // Prevents text selection while dragging
    touchAction: 'none' // Improves touch dragging on mobile
  };

  const toggleCompleted = () => {
    onUpdate({ ...task, completed: !completed });
  };

  const handlePriorityChange = (e) => {
    onUpdate({ ...task, priority: e.target.value });
  };

  const handleDeadlineChange = (e) => {
    onUpdate({ ...task, deadline: e.target.value });
  };

  // Optional: Add title/description editing if needed (for now, they're display-only)
  const handleTitleChange = (e) => {
    onUpdate({ ...task, title: e.target.value });
  };

  const handleDescriptionChange = (e) => {
    onUpdate({ ...task, description: e.target.value });
  };

  return (
    <div
      ref={setNodeRef}
      style={mergedStyle}
      {...attributes} // Only on root: ARIA and role
      className="task-card"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') toggleCompleted();
        // dnd-kit handles arrow keys for keyboard dragging
      }}
      aria-label={`Draggable task: ${title}, Priority: ${priority}, Deadline: ${deadline}`}
    >
      <input
        type="text"
        value={title}
        onChange={handleTitleChange}
        placeholder="Task title"
        style={{ fontSize: '1.2em', fontWeight: 'bold', color: priorityColor[priority], border: 'none', background: 'transparent', width: '100%', marginBottom: '8px' }}
        aria-label="Task title"
      />
      <textarea
        value={description}
        onChange={handleDescriptionChange}
        placeholder="Description"
        style={{ width: '100%', border: 'none', background: 'transparent', marginBottom: '8px' }}
        aria-label="Task description"
        rows={2}
      />
      <label style={{ display: 'block', marginBottom: '4px' }}>
        Priority:
        <select value={priority} onChange={handlePriorityChange} aria-label="Priority level" style={{ marginLeft: '4px' }}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      <label style={{ display: 'block', marginBottom: '4px' }}>
        Deadline:
        <input
          type="date"
          value={deadline}
          onChange={handleDeadlineChange}
          aria-label="Deadline date"
          style={{ marginLeft: '4px' }}
        />
      </label>
      <label style={{ display: 'block' }}>
        <input
          type="checkbox"
          checked={completed}
          onChange={toggleCompleted}
          aria-label="Mark as completed"
        />
        Completed
      </label>
      {/* Drag handle: Only listeners here for drag initiation */}
      <div
        style={{
          float: 'right',
          cursor: 'grab',
          fontSize: '1.5em',
          userSelect: 'none',
          padding: '4px',
          background: 'rgba(0,0,0,0.1)',
          borderRadius: '4px',
          marginTop: '-10px' // Aligns nicely
        }}
        {...listeners} // Drag events only on handle
        aria-label="Drag handle"
      >
        ⋮⋮
      </div>
    </div>
  );
};

export default TaskCard;