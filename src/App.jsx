import {useState } from 'react'
import './App.css';
import RandomNumber from './components/RandomNumber';
import Counter from './components/Counter'
import PlusButton from './components/PlusButton';
import MinusButton from './components/MinusButton';
import ResetButton from './components/ResetButton';

const App = () => {
  console.log("App rendered");
  

  const [count, setCounts] = useState(0);

  const increment = () => {
    setCounts(count + 1);
  }

  const decrement = () => {
    setCounts(count - 1);
  }
  const reset = () => {
    setCounts(0);
  }

  return (
    <>
    <RandomNumber maxValue={1000}/>
    <Counter count={count}/>
    <PlusButton onClick={increment} />
    <MinusButton onClick={decrement} />
    <ResetButton onClick={reset} />


    </>
  )
}

export default App