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
    cursor: isDragging ? 'grabbing' : 'default',
    userSelect: isDragging ? 'none' : 'auto',
    touchAction: 'none',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative'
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
      {...attributes}
      className="task-card"
      role="listitem" // Better semantics for sortable list
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.stopPropagation(); // Prevent bubble on key press too
          toggleCompleted();
        }
      }}
      aria-label={`Draggable task: ${title}, Priority: ${priority}, Deadline: ${deadline}`}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Task title"
          style={{ flex: 1, fontSize: '1.2em', fontWeight: 'bold', color: priorityColor[priority], border: 'none', background: 'transparent', marginRight: '16px' }}
          aria-label="Task title"
        />
        <div
          style={{
            cursor: 'grab',
            fontSize: '1.5em',
            userSelect: 'none',
            padding: '4px',
            background: 'rgba(0,0,0,0.1)',
            borderRadius: '4px',
            whiteSpace: 'nowrap'
          }}
          {...listeners}
          aria-label="Drag handle"
        >
          ⋮⋮
        </div>
      </div>

      <textarea
        value={description}
        onChange={handleDescriptionChange}
        placeholder="Description"
        style={{ width: '100%', border: 'none', background: 'transparent', marginBottom: '8px', resize: 'vertical' }}
        aria-label="Task description"
        rows={2}
      />

      <div style={{ display: 'flex', gap: '16px', marginBottom: '8px' }}>
        <label style={{ flex: 1 }}>
          Priority:
          <select value={priority} onChange={handlePriorityChange} aria-label="Priority level" style={{ marginLeft: '4px', width: '100%' }}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label style={{ flex: 1 }}>
          Deadline:
          <input
            type="date"
            value={deadline}
            onChange={handleDeadlineChange}
            aria-label="Deadline date"
            style={{ marginLeft: '4px', width: '100%' }}
          />
        </label>
      </div>

      <label 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          cursor: 'pointer', 
          userSelect: 'none', 
          padding: '8px', 
          borderRadius: '4px', 
          transition: 'background 0.2s' 
        }} 
        onClick={(e) => e.stopPropagation()} // Stop bubble on label click
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.05)'} // Hover feedback
        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
      >
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => {
            e.stopPropagation(); // Stop bubble on checkbox change
            toggleCompleted();
          }}
          aria-label="Mark as completed"
          style={{ marginRight: '8px' }}
        />
        Completed
      </label>
    </div>
  );
};

export default TaskCard;