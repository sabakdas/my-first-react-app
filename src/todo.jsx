// export default function ToDo (props){
//     return(
//         <li>Task:{props.task}</li>
//     )
// }

// export default function ToDo ({task, isDone}){
//     if(isDone === true){
//         return <li>Done:{task}</li>
//     }
//     else{
//         return <li>Do now:{task}</li>
//     }

// }

//conditional rendering: 3 ternary
// condition ? true: false

export default function ToDo ({task, isDone, time = 0}){
    return isDone ? <li>Done: {task}</li> : <li>Not done:{task}</li>
}