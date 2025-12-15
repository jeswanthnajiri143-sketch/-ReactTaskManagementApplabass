import { v4 as uuidv4 } from 'uuid';

export const getTasks = () => {
  const tasks = localStorage.getItem('tasks');
  return tasks ? JSON.parse(tasks) : [];
};

export const saveTasks = (tasks) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

export const createTask = (title, description, assigneeId) => {
  const task = {
    id: uuidv4(),
    title,
    description,
    assigneeId,
    status: 'Pending'
  };
  const tasks = getTasks();
  tasks.unshift(task);
  saveTasks(tasks);
  return task;
};

export const updateTaskAssignee = (taskId, newAssigneeId) => {
  const tasks = getTasks();
  const updatedTasks = tasks.map(task =>
    task.id === taskId ? { ...task, assigneeId: newAssigneeId } : task
  );
  saveTasks(updatedTasks);
};

export const updateTaskStatus = (taskId, status) => {
  const tasks = getTasks();
  const updatedTasks = tasks.map(task =>
    task.id === taskId ? { ...task, status } : task
  );
  saveTasks(updatedTasks);
};

export const getUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};