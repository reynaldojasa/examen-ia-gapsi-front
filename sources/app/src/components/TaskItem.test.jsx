import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { TaskItem } from './TaskItem';

const baseTask = {
  id: 't1',
  title: 'Comprar pan',
  description: 'Integral',
  completed: false,
  createdDate: '18-dic-26',
  createdTime: '10:30',
};

describe('TaskItem', () => {
  test('no tiene tachado cuando completed=false', () => {
    render(<TaskItem task={baseTask} onToggle={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('Comprar pan')).not.toHaveClass('line-through');
  });

  test('muestra tachado cuando completed=true (peso 4 del examen)', () => {
    render(<TaskItem task={{ ...baseTask, completed: true }} onToggle={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('Comprar pan')).toHaveClass('line-through');
  });

  test('muestra fecha y hora tal cual llegan del Gateway, sin reformatear', () => {
    render(<TaskItem task={baseTask} onToggle={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('18-dic-26 · 10:30')).toBeInTheDocument();
  });

  test('el checkbox refleja el estado completed', () => {
    render(<TaskItem task={{ ...baseTask, completed: true }} onToggle={() => {}} onDelete={() => {}} />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });
});
