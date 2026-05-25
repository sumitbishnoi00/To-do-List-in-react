import React, { useEffect, useState } from 'react'

const Todolist = () => {

  const [inputvalue, setInputValue] = useState("")
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(-1)

  useEffect(() => {
    JSON.parse(localStorage.getItem("tasks"))
      ? setTasks(JSON.parse(localStorage.getItem("tasks")))
      : null
  }, [])

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  function enterBtn() {
    inputvalue.trim() === ""
      ? alert("Enter Something!")
      : editIndex === -1
        ? setTasks([...tasks, inputvalue])
        : setTasks(
          tasks.map((item, index) =>
            index === editIndex ? inputvalue : item
          )
        )

    inputvalue.trim() !== "" ? setInputValue("") : null

    inputvalue.trim() !== "" ? setEditIndex(-1) : null
  }

  function edittask(index) {
    setInputValue(tasks[index]);

    setEditIndex(index);
  }

  function removeTask(index) {
    setTasks(tasks.filter((item, itemindex) =>
      itemindex !== index
    ))
  }

  function popBtn() {

    tasks.length > 0
      ? setTasks(tasks.slice(0, -1))
      : null
  }

  function deleteBtn() {

    tasks.length > 0
      ? setTasks([])
      : null
  }

  return (
    <section className='min-h-screen flex items-center justify-center sm:px-5 px-4'>
      <div className='max-w-200 w-full mx-auto'>
        <h1 className='sm:text-5xl text-4xl font-bold mb-6 text-center md:text-start '>
          To-do List
        </h1>
        <div className='flex flex-col sm:flex-row sm:gap-5 gap-4 max-md:flex-wrap max-md:items-center max-md:justify-center'>
          <input type="text" placeholder='Enter Value' value={inputvalue} onChange={(e) => setInputValue(e.target.value)} className='border border-blue-300 rounded-full sm:px-7 px-5 sm:h-15 h-13 outline-none w-full max-w-100' />

          <div className='flex items-center sm:gap-5 gap-4 max-sm:flex-wrap max-sm:items-center max-sm:justify-center'> 
            <button onClick={enterBtn} className='px-10 h-15 border border-transparent rounded-4xl font-bold text-3xl text-white bg-blue-300 hover:text-blue-300 hover:bg-white hover:border-blue-300 transition-all duration-500 cursor-pointer'>
              {editIndex === -1 ? "Enter" : "update"}
            </button >

            <button onClick={popBtn} className='px-10 h-15 border border-transparent rounded-4xl font-bold text-3xl text-white bg-blue-300 hover:text-blue-300 hover:bg-white hover:border-blue-300 transition-all duration-500 cursor-pointer'>
              Pop
            </button>

            <button onClick={deleteBtn} className='px-10 h-15 border border-transparent rounded-4xl font-bold text-3xl text-white bg-blue-300 hover:text-blue-300 hover:bg-white hover:border-blue-300 transition-all duration-500 cursor-pointer'>
              Delete
            </button>
          </div>
        </div>

        <ul className='mt-8 flex flex-col gap-4'>
          {tasks.map((item, index) => (
            <li key={index} className='text-2xl font-semibold'>
              <span onClick={() => edittask(index)} className=' cursor-pointer'>
                {item}
              </span>
              <span onClick={() => removeTask(index)} className=' cursor-pointer'>
                ❌
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Todolist