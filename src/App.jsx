
import './App.css'
import ToDo from './todo'
import Actor from './actor';
import Library from './library';
import Counter from './counter';
import Batsman from './Batsman';

function App() {
 
const actors = ["Bappa Raj", "Omar Sunny", "Salman Shah"];
  return (
    <>
      <h1>Vite + React</h1>

      <Counter></Counter>
      <Batsman></Batsman>

      <Library></Library>
      {/* <ToDo task="learn react" isDone = {true}></ToDo>
      <ToDo task="Revise JS" isDone = {false}></ToDo>
      <ToDo task="Take a shower" isDone = {false}></ToDo> */}
      {
        actors.map(actor => <Actor actor ={actor}></Actor>)
      }
    </>
  )
}


export default App
