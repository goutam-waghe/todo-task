import React, { useEffect, useState } from "react";
import { todos } from "./db";
import Main from "./components/Main";


function App() {
    const [input, setInput] = useState("")
    let [isempty , setEmpty] = useState("")
    let [isbtn, setBtn] = useState(true)
   
    let [todo, setTodos] = useState(todos);
    let [index , setIndex] = useState(-1)


    const btnHandler = () => {
        if(input.trim() == "")
        {
            setEmpty("fill the vailid input !")
            return
        }
        todos.push({"text":input  , 'isComplete':false})
        setInput("")
        setEmpty("")
    }
    const updateHandler = () => {
        if(todo.length == 0)
        {
            setBtn(true)
            setInput("")
            return
        }
    
        if(input.trim() == "")
        {
            setEmpty("fill the vailid input !")
            return
        }
          let info =  todos[index]
          info.text = input ;
          setTodos(todos)

           

          console.log(info)
          setInput("")
          setBtn(true)
           setEmpty("")

    }


    return <>
        <div className="p-10">
            <h1 className="text-center">TODO APP</h1>
            <div className="flex flex-col justify-center items-center gap-10 pt-15">
                <div className="w-[50%] flex gap-6 justify-between ">
                    
                    <input type="text" className="bg-gray-100 p-2 flex-1 "required value={input} onChange={(e) => {
                        setInput(e.target.value)
                    }} />
                    {

                        isbtn ? <button className="bg-amber-400 px-6 py-2 rounded" onClick={btnHandler}>Add</button>
                            : <button className="bg-amber-400 px-6 py-2 rounded" onClick={updateHandler}>Update</button>
                    }
                    
                </div>
                <div className="text-red-500">{isempty}</div>

                <Main todos={todos} setTodos={setTodos}   setInput={setInput}  setBtn={setBtn} setIndex={setIndex}/>


            </div>
            <div>

            </div>
        </div>


    </>
}

export default App
