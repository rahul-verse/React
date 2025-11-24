import React from 'react'

const Container = () => {
  return (
    <>
        <div className="box">
            <p>Daily Todos</p>
            <form>
                <input type="text" placeholder='Add new todos'/>
                <button type="submit">Add</button>
            </form>
            <div className="section">
                <button className="all">All</button>
                <button className="Active">Active</button>
                <button className="Completed">Completed</button>
            </div>
            <div className="displayTask">
                  <ul>
                    <li><input type="checkbox" /> Task 1</li>
                    <li><input type="checkbox" /> Task 2</li>
                    <li><input type="checkbox" /> Task 3</li>
                </ul>
            </div>
        </div>
    </>
  )
}

export default Container