import React, { useEffect, useState } from 'react'
import EditFillIcon from 'remixicon-react/EditFillIcon';

const Main = ( {todos , setTodos  , setInput , setBtn , setIndex} ) => {
  const [iscomplete , setComplete] = useState(true);
 
  const edithandler = (index) => {
        let info =  todos[index]
        setInput(info.text)
        setBtn(false)
        setIndex(index)
  }
  
  const checkHandler = (index) => {
    let info = todos[index]
    info.isComplete = !info.isComplete
    setComplete(!iscomplete)

  }

  
  
  return (
   <div className='w-[50%] min-h-[300px] flex flex-col items-center gap-4'>
    {
      
      todos.length === 0 ?<p>Add your todos</p> :todos?.map((value , index) => {
      return <div key={index} className='bg-gray-100 w-full flex justify-between items-center px-10 py-4'>
        
        <div className='flex gap-4'>
        <input type="checkbox"  onClick={(e) => {
            checkHandler(index)
        }}/>
        <p className={`${value.isComplete? "line-through" :""} `}>{value.text}</p>
        </div>
        
        <div className='flex gap-8 items-center' >
             <EditFillIcon size={24} color="#000"  onClick={() => {
              edithandler(index)
             }}/>
             <div className='font-bold text-2xl cursor-pointer' onClick={(e)=>{
               todos.splice(index, 1);
               console.log(todos)
               let updated = [...todos]
               console.log(updated)
               setTodos(updated)
             }}>X</div>  
        </div>
       
      </div>
      })
    }
   </div>
    
  )
}
export default Main