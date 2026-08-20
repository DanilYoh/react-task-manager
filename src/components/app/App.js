import React, { Component } from 'react';

import NewTaskForm from '../new-task-form';
import TaskList from '../task-list';
import Footer from '../footer';

export default class App extends Component {
  state = {
    taskData: [
      this.createTaskItem('Completed task'),
      this.createTaskItem('Editing task'),
      this.createTaskItem('Active task'),
    ],
    filter: 'all',
  };

  createTaskItem(label) {
    return {
      label,
      id: crypto.randomUUID(),
      completed: false,
      active: true,
      editing: false,
    };
  }
  
  onFilterChange = (filter) => {
    this.setState({
      filter,
    });
  };

  onEdit = (id) => {
    this.toggleProperty(id, 'editing');
  };

  onToggleDone = (id) => {
    this.toggleProperty(id, 'completed');
  };

  addTask = (text) => {
    const newItem = this.createTaskItem(text);

    this.setState(({ taskData }) => {
      const newArr = [...taskData, newItem];
      return {
        taskData: newArr,
      };
    });
  };

  handleEditTask = (id, text) => {
    this.setState(({ taskData }) => {
      return {
        taskData: taskData.map((task) =>
          task.id === id ? { ...task, label: text, editing: false } : task,
        ),
      };
    });
  };

  deleteTask = (id) => {
    this.setState(({ taskData }) => ({
      taskData: taskData.filter((item) => item.id !== id),
    }));
  };

  toggleProperty = (id, propName) => {
    this.setState(({ taskData }) => {
      return {
        taskData: taskData.map((task) =>
          task.id === id ? { ...task, [propName]: !task[propName] } : task,
        ),
      };
    });
  };

  filter = (items, filter) => {
    switch (filter) {
      case 'all':
        return items;
      case 'active':
        return items.filter((el) => !el.completed);
      case 'completed':
        return items.filter((el) => el.completed);
      default:
        return items;
    }
  };

  onClearCompleted = () => {
    this.setState(({ taskData }) => ({
      taskData: taskData.filter((el) => !el.completed),
    }));
  };

  render() {
    const taskCount = this.state.taskData.filter((task) => !task.completed).length;
    const { taskData, filter } = this.state;
    const visibleTasks = this.filter(taskData, filter);
    return (
      <section className="todoapp">
        <NewTaskForm onAddTask={this.addTask} />
        <section className="main">
          <TaskList
            taskData={visibleTasks}
            onDeleted={this.deleteTask}
            onToggleDone={this.onToggleDone}
            onEdit={this.onEdit}
            handleEditTask={this.handleEditTask}
          />
          <Footer
            count={taskCount}
            filter={filter}
            onFilterChange={this.onFilterChange}
            onClearCompleted={this.onClearCompleted}
          />
        </section>
      </section>
    );
  }
}
