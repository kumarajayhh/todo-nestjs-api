import { NotFoundException } from '@nestjs/common';
import { TodosService } from './todos.service';

describe('TodosService', () => {
  let service: TodosService;

  beforeEach(() => {
    service = new TodosService();
  });

  it('stores a todo from the create dto', () => {
    const created = service.create({
      title: 'Buy milk',
      description: '2%',
      completed: false,
    });

    expect(created).toEqual({
      id: 1,
      title: 'Buy milk',
      description: '2%',
      completed: false,
    });
    expect(service.findAll()).toEqual([created]);
    expect(service.findOne(1)).toEqual(created);
  });

  it('leaves description unset when the dto omits it', () => {
    const created = service.create({ title: 'Walk', completed: false });

    expect(created.description).toBeUndefined();
  });

  it('applies a partial update', () => {
    service.create({ title: 'Buy milk', completed: false });

    const updated = service.update(1, { completed: true });

    expect(updated).toEqual({
      id: 1,
      title: 'Buy milk',
      description: undefined,
      completed: true,
    });
  });

  it('removes a todo', () => {
    service.create({ title: 'Buy milk', completed: false });

    service.remove(1);

    expect(service.findAll()).toEqual([]);
  });

  it('throws when the id is missing', () => {
    expect(() => service.findOne(9)).toThrow(NotFoundException);
    expect(() => service.update(9, { title: 'Nope' })).toThrow(
      NotFoundException,
    );
    expect(() => service.remove(9)).toThrow(NotFoundException);
  });
});
