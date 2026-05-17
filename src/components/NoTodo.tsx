import img from "../assets/no-projects.png";
// import { useAppContext } from "../App";
import React from "react";
import useModal from "../hooks/useModal";
function NoTodo() {
  // const  showModalContext  = useAppContext();

  // const {setModalType} = showModalContext;
const setModalType = useModal((state) => state.setModalType);

  return (
    
      <div className="flex flex-col items-center justify-center w-full h-full text-center px-4">
        <img className="w-20 h-20 md:w-24 md:h-24 mb-4 opacity-80" src={img} alt="" />
        <h2  className="text-lg md:text-xl font-bold mb-2">
          No Project Selected
        </h2>
        <p className="text-stone-500 mb-6 text-sm md:text-base">
          Select a project or get started with a new one
        </p>
        <button
          onClick={() => setModalType('addProject')}
          className="bg-stone-900 text-white px-6 py-3 rounded-xl hover:bg-stone-700 transition"
        >
          Create new project
        </button>
      </div>
  );
}

export default NoTodo;









// // 1
// interface cardProps {
//     name: string;
//     age: number;
// }
// function UserCard({ name, age }: cardProps) {
//     return (
//       <div>
//         <h2>{name}</h2>
//         <p>{age}</p>
//       </div>
//     );
//   }
// //   2

// import { useState } from "react";

// function Counter() {
//   const [count, setCount] = useState<number>(0);

//   return (
//     <button onClick={() => setCount(count + 1)}>
//       {count}
//     </button>
//   );
// }

// // 3

// function InputField() {
//   const [text, setText] = useState<string>("");

//   function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
//     setText(e.target.value);
//   }

//   return <input value={text} onChange={handleChange} />;
// }
// // 4
// interface user {
//         id: number;
//         name: string;
    
// }
// const users = [
//     { id: 1, name: "Alex" },
//     { id: 2, name: "John" },
//   ];
  
//   function UsersList() {
//     return (
//       <ul>
//         {users.map((user) => (
//           <li key={user.id}>{user.name}</li>
//         ))}
//       </ul>
//     );
//   }
// //   5
// import { useReducer } from "react";

// const initialState = { count: 0 };
// interface State {
//     count: number;

// }
// interface Action{
//     type: string;
// }
// function reducer(state: State, action: Action): State {
//   switch (action.type) {
//     case "increment":
//       return { count: state.count + 1 };
//     case "decrement":
//       return { count: state.count - 1 };
//     default:
//       return state;
//   }
// }

// function Counter() {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   return (
//     <>
//       <button onClick={() => dispatch({ type: "increment" })}>+</button>
//       <p>{state.count}</p>
//       <button onClick={() => dispatch({ type: "decrement" })}>-</button>
//     </>
//   );
// }
// // 6
// interface Searc{
//     onSearch: (value: string) => void;
// }
// function Search({ onSearch }: Searc) {
//     return (
//       <input
//         onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSearch(e.target.value)}
//         placeholder="Search..."
//       />
//     );
//   }