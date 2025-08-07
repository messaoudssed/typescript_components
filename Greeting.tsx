import React from 'react';

// 1- Define an interface for the component props
interface GreetingProps {
  name: string; // You expect a 'name' prop of type string
}

// 2- Annotate the props type in the functional component
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
