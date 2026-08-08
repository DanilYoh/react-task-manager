import React, { Component } from 'react';
import { formatDistanceToNow } from 'date-fns';
import PropTypes from 'prop-types';

export default class Task extends Component {
  static defaultProps = {
    updateInterval: 1000,
  };

  static propTypes = {
    completed: PropTypes.bool.isRequired,
    editing: PropTypes.bool.isRequired,
    handleEditTask: PropTypes.func.isRequired,
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    onDeleted: PropTypes.func.isRequired,
    onEdit: PropTypes.func.isRequired,
    onToggleDone: PropTypes.func.isRequired,
    updateInterval: PropTypes.number,
  };

  state = {
    label: this.props.label,
    dateCreate: new Date(),
    currentTime: '',
  };

  componentDidMount() {
    const { updateInterval } = this.props;
    this.timeUpdate = setInterval(() => {
      const dateNow = this.state.dateCreate;
      const textTimeDistance = formatDistanceToNow(new Date(dateNow), { includeSeconds: true });
      this.setState({
        currentTime: textTimeDistance,
      });
    }, updateInterval);
  }

  componentWillUnmount() {
    clearInterval(this.timeUpdate);
  }

  onEditChange = (e) => {
    this.setState({
      label: e.target.value,
    });
  };

  onEditSubmit = (e) => {
    e.preventDefault();
    this.props.handleEditTask(this.props.id, this.state.label);
  };

  render() {
    let { onDeleted, completed, onToggleDone, editing, onEdit } = this.props;
    const textTime = `created ${this.state.currentTime} ago`;
    let { label } = this.state;
    const taskClassNames = [completed && 'completed', editing && 'editing'].filter(Boolean).join(' ');

  
      return (
        <li className={taskClassNames}>
          <div className="view">
            <input type="checkbox" className="toggle" checked={completed} onChange={onToggleDone} />
            <label>
              <span className="description">{label}</span>
              <span className="created">{textTime}</span>
            </label>
            <button type="button" className="icon icon-edit" aria-label="Edit task" onClick={onEdit}></button>
            <button type="button" className="icon icon-destroy" aria-label="Delete task" onClick={onDeleted}></button>
          </div>
          {editing && (
            <form onSubmit={this.onEditSubmit}>
            <input type="text" className="edit" value={label} onChange={this.onEditChange} />
          </form>
          )}
        </li>
      );
  }
}
