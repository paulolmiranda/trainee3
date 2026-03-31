import { Test, TestingModule } from '@nestjs/testing';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';

describe('TaskController', () => {
  let controller: TaskController;
  let service: TaskService;

  const mockTaskService = {
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TaskController],
      providers: [
        {
          provide: TaskService,
          useValue: mockTaskService,
        },
      ],
    }).compile();

    controller = module.get<TaskController>(TaskController);
    service = module.get<TaskService>(TaskService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of tasks', async () => {
      const expectedTasks = [
        { id: 1, title: 'Task 1', completed: false },
        { id: 2, title: 'Task 2', completed: true },
      ];
      
      mockTaskService.findAll.mockReturnValue(expectedTasks);

      const result = controller.findAll();

      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual(expectedTasks);
    });
  });

  describe('create', () => {
    it('should create and return a new task', () => {
      const newTask = { title: 'New Task', completed: false };
      const createdTask = { id: 1, ...newTask };
      
      mockTaskService.create.mockReturnValue(createdTask);

      const result = controller.create(newTask);

      expect(service.create).toHaveBeenCalledWith(newTask);
      expect(result).toEqual(createdTask);
    });
  });

  describe('update', () => {
    it('should update and return the task', () => {
      const taskId = 1;
      const updateData = { title: 'Updated Task', completed: true };
      const updatedTask = { id: taskId, ...updateData };
      
      mockTaskService.update.mockReturnValue(updatedTask);

      const result = controller.update(taskId, updateData);

      expect(service.update).toHaveBeenCalledWith(taskId, updateData);
      expect(result).toEqual(updatedTask);
    });
  });

  describe('delete', () => {
    it('should delete and return confirmation', () => {
      const taskId = 1;
      const deleteResponse = { message: 'Task deleted successfully' };
      
      mockTaskService.delete.mockReturnValue(deleteResponse);

      const result = controller.delete(taskId);

      expect(service.delete).toHaveBeenCalledWith(taskId);
      expect(result).toEqual(deleteResponse);
    });
  });
});
