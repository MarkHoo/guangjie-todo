// src/components/kanban/KanbanBoard.tsx
import { StrictModeDroppable } from './StrictModeDroppable';
import TaskCard from './TaskCard';
import { Board, Task } from '../../store/types';

interface KanbanBoardProps {
  board: Board;
  tasks: Record<string, Task>;
}

export default function KanbanBoard({ board, tasks }: KanbanBoardProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {board.columns.map((column) => (
        <div key={column.id} className="flex flex-col w-64 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <div className="p-3 font-bold bg-gray-200 dark:bg-gray-700 rounded-t-lg">
            {column.title} ({column.taskIds.length})
          </div>
          <StrictModeDroppable droppableId={column.id}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="flex-1 p-2 min-h-[500px]"
              >
                {column.taskIds.map((taskId, index) => {
                  const task = tasks[taskId];
                  if (!task) return null;
                  return (
                    <TaskCard
                      key={task.id}
                      task={task}
                      index={index}
                    />
                  );
                })}
                {provided.placeholder}
              </div>
            )}
          </StrictModeDroppable>
        </div>
      ))}
    </div>
  );
}