import { useEffect, useState } from 'react';
import { supabase } from './utils/supabase';

import { fetchData, type Data } from './api/fetchData';


import "./css/network.css"


export default function Main() {

    const tableName = "list_settings"

    const [items, setItems] = useState<any[]>([]);
    const [newTable, setNewTable] = useState(String);
    const [color, setColor] = useState<string>('#3b82f6');




    useEffect(() => {
    FetchData(tableName).then(setItems)

    }, [])

  async function handleAddTable() {
     if (!newTable.trim()) return;

    const { data, error } = await supabase
      .from('list_settings')
      .insert({ name: newTable})
      .select()
      .single();

    if (error) {
      throw new Error(`add table error: ${error.message}`);
    }

    // Add the newly inserted row (with its database-generated id) to state
    setItems((prevItems) => [...prevItems, data]);
    setNewTable('');
  }

  async function deleteTable( id : number, tableID: number) {
    const isConfirmed = window.confirm('Are you sure you want to delete this table?');
    
    if (isConfirmed) {
      
    const { data, error } = await supabase
        .from('list_settings')
        .delete()
        .eq('id', id)
     
    if (error) {
        throw new Error(`fetch error: ${error.message}`);
    }
    
    FetchData(tableName).then(setItems)
    return data;
  }
    }

    
  async function handleChangeTableColor(tableID: number, color : string ) {
    const { data, error } = await supabase
      .from('list_settings')
      .update({ color: color})
      .eq('tableID',tableID)
      .select()
      setColor(color)
      FetchData(tableName).then(setItems)
    }
   
  
    
    


''
    return (
        <div > 
          <div>
        <button onClick={handleAddTable}>Add Task</button>
                <input
          type="text"
          value={newTable}
          onChange={(e) => setNewTable(e.target.value)}
          placeholder="New table..."
        />

        </div>
            <ul>
                
                {items.map((item : any) => (
                    
                    <li className="table" key={item.id}  style={{backgroundColor: item.color}}>
                      


                    <div className='tableTitleHolder'> <p> table {item.id}<strong>  {item.name}</strong> </p> 
                    <p  className="deleteTaskButton" onClick={() => deleteTable(item.id, item.tableID)}>X</p>  
                    <input
                          type="color"
                          value={item.color}
                          onChange={(e) => handleChangeTableColor(item.tableID, e.target.value)}
            
                       /></div>
                      
                    
                    <TaskList tableID={item.id }/>

                    </li>
                ))}
            </ul>


        </div>
              )

  async function FetchData(tableName:string) {
  const { data, error } = await supabase
    .from(tableName)
    .select()
    
    
    if (error) {
        throw new Error(`fetch error: ${error.message}`);
    }
     
        // setItems(data)
        return data;
        
    }


}

// function TaskList({ tableID }: { tableID: number }) {
        
//     async function get_table(tableID : number) {
//         const { data, error } = await supabase
//         .from('list_settings')
//         .select()
//         .eq('tableID', tableID)
//         .single();

//     if (error) {
//         throw new Error(`update error: ${error.message}`);
//     }
//     return data;
//     }

//     async function FetchTasks(tableID : number) {
//         const { data, error } = await supabase
//         .from('list_tasks')
//         .select()
//         .eq('tableID', tableID)
//         console.log(tableID)        

//     if (error) {
//         throw new Error(`update error: ${error.message}`);
//     }
    
//     return data;
//     }

    
//     const [items, setItems] = useState<any[]>([]); 
  

  
//     useEffect(() => {
//     FetchTasks(tableID).then(setItems)
   
//     }, [])
//     return (
//         <div>
//              <ul>
//                     {items.map((item : any) => (
                    
//                     <li key={item.id}>
//                     <p>task</p>
//                     <p>{item.id}</p>
//                     <strong>{item.task}</strong>
//                     </li>
//                     ))}
//             </ul>
//     </div>
//     )

// }



function TaskList({ tableID }: { tableID: number }) {


  const [items, setItems] = useState<any[]>([]);
  const [newTask, setNewTask] = useState('');
  const [gambledTask, setNewGambledTask] = useState();

    async function roll (tableID: number) {
        // FetchTasks(tableID).then(setItems)

        const rows = [];
        for (let i = 0; i < items.length; i++) {
                for (let q = 0; q < items[i].weight; q++) {
                rows.push(items[i].task)
            }}
         const randomNumber = Math.floor(Math.random() * rows.length);
         console.log(randomNumber)
        return rows[randomNumber]

    }

  async function FetchTasks(tableID: number) {
    const { data, error } = await supabase
      .from('list_tasks')
      .select()
      .eq('tableID', tableID);

    if (error) {
      throw new Error(`fetch error: ${error.message}`);
    }

    return data;
  }


async function deleteTask( id : number, tableID: number) {
    const { data, error } = await supabase
        .from("list_tasks")
        .delete()
        .eq('id', id)
        .select()
        .single()

    if (error) {
        throw new Error(`fetch error: ${error.message}`);
    }
    
    FetchTasks(tableID).then(setItems)
    return data;
    }




  useEffect(() => {
    FetchTasks(tableID).then(setItems);
  }, [tableID]);

  async function handleAddTask() {
    if (!newTask.trim()) return;

    const { data, error } = await supabase
      .from('list_tasks')
      .insert({ task: newTask, tableID: tableID })
      .select()
      .single();

    if (error) {
      throw new Error(`add task error: ${error.message}`);
    }

    // Add the newly inserted row (with its database-generated id) to state
    setItems((prevItems) => [...prevItems, data]);
    setNewTask('');
  }

  return (
    <div>
      <div className='tableControls'>
        <h3 onClick ={() => roll(tableID).then(setNewGambledTask)} >roll result = {gambledTask}</h3>

        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New task..."
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <ul>
        {items.map((item: any) => (
          <li key={item.id} className='task'>
            <p>{item.id}</p>
            <p>{item.task}</p>
            {/* <p className='taskDate'>{item.created_at}</p> */}
           <p className="deleteTaskButton"><div  onClick={() => deleteTask(item.id, item.tableID)}>X</div></p>
          </li>
        ))}
      </ul>
    </div>
  );
}

