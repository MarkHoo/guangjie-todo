// src/views/KanbanView.tsx
import { useState } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { useAppStore } from '../store/useAppStore';
import BoardList from '../components/kanban/BoardList';
import KanbanBoard from '../components/kanban/KanbanBoard';

export default function KanbanView() {
  const { boards, tasks, setCurrentView } = useAppStore();
  const [selectedBoardId, setSelectedBoardId] = useState<string | null>(null);

  const selectedBoard = boards.find(b => b.id === selectedBoardId) || boards[0];

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // 实际项目中需更新 store，此处简化
    console.log('Drag:', draggableId, 'from', source, 'to', destination);
  };

  if (boards.length === 0) {
    return <BoardList />;
  }

  return (
    <div>
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          {selectedBoard ? selectedBoard.name : '任务看板'}
        </h1>
        <button
          onClick={() => setCurrentView('overview')}
          className="text-blue-500 hover:underline"
        >
          返回总览
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        {selectedBoard && <KanbanBoard board={selectedBoard} tasks={tasks} />}
      </DragDropContext>
    </div>
  );
}