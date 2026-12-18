import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { TaskList } from './TaskList';

describe('TaskList', () => {
  test('muestra mensaje de lista vacía cuando no hay tareas', () => {
    render(
      <TaskList items={[]} loading={false} error={null} hasMore={false} onLoadMore={() => {}} onToggle={() => {}} onDelete={() => {}} />,
    );
    expect(screen.getByText(/No tienes tareas todavía/i)).toBeInTheDocument();
  });

  test('muestra el mensaje de error cuando hay error', () => {
    render(
      <TaskList items={[]} loading={false} error="Algo salió mal" hasMore={false} onLoadMore={() => {}} onToggle={() => {}} onDelete={() => {}} />,
    );
    expect(screen.getByText('Algo salió mal')).toBeInTheDocument();
  });

  test('renderiza una tarea de la lista', () => {
    const task = { id: '1', title: 'Tarea 1', completed: false, createdDate: '18-dic-26', createdTime: '10:00' };
    render(
      <TaskList items={[task]} loading={false} error={null} hasMore={false} onLoadMore={() => {}} onToggle={() => {}} onDelete={() => {}} />,
    );
    expect(screen.getByText('Tarea 1')).toBeInTheDocument();
  });
});
