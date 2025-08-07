import React, { Component } from 'react';

// 1- Define interfaces for props and state
interface CounterProps {} // No props in this example
interface CounterState {
  count: number; // state.count is a number
}

// 2- Annotate the class with props and state types
class Counter extends Component<CounterProps, CounterState> {
  // 3- Explicitly type the state
  state: CounterState = {
    count: 0
  };

  // 4- Method remains unchanged
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
