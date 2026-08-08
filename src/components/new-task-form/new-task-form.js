import React from 'react';
import PropTypes from 'prop-types';

export default class NewTaskForm extends React.Component {
  static propTypes = {
    onAddTask: PropTypes.func.isRequired,
  };

  state = {
    label: '',
  };

  onSubmit = (e) => {
    e.preventDefault();
    if (this.state.label.trim().length) {
      this.props.onAddTask(this.state.label.trim());
    }
    this.setState({
      label: '',
    });
  };
  onInputChange = (e) => {
    this.setState({
      label: e.target.value,
    });
  };

  render() {
    return (
      <header className="header">
        <h1>todos</h1>
        <form onSubmit={this.onSubmit}>
          <input
            type="text"
            className="new-todo"
            placeholder="What needs to be done?"
            autoFocus
            onChange={this.onInputChange}
            value={this.state.label}
          />{' '}
        </form>
      </header>
    );
  }
}
