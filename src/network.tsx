import { useEffect, useState } from 'react';
import { supabase } from './utils/supabase';

import { fetchData, type Data } from './api/fetchData';
import { table } from 'console';

import "./css/network.css"



export default function Main() {

    const tableName = "list_settings"

    const [items, setItems] = useState<any[]>([]);
    
    useEffect(() => {
    FetchData(tableName).then(setItems)

    }, [])

''
    return (
        <div> 
       
            <ul>
                {items.map((item : any) => (
                    
                    <li key={item.id}>
                    <p>table {item.id}<strong>  {item.name}</strong></p>
                    
                    
                    <TaskList tableID={item.id }/>

                    </li>
                ))}
            </ul>


        </div>
    )

  async function FetchData( tableName:string) {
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
      <div>
        <div onClick ={() => roll(tableID).then(setNewGambledTask)} >roll button result = {gambledTask}</div>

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
            <strong>{item.task}</strong>
            <p onClick={() => deleteTask(item.id, item.tableID)}>X</p>
          </li>
        ))}
      </ul>
    </div>
  );
}



// fetch data
// export async function FetchData( tableName:string) {
//   const { data, error } = await supabase
//     .from(tableName)
//     .select()
    

//   if (error) {
//     throw new Error(`fetch error: ${error.message}`);
//   }

//   return data;
// }

// fetch data
export async function UpdateData (tableName:string, id: number, update: any) {
  const { data, error } = await supabase
    .from(tableName)
    .update(update)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(`update error: ${error.message}`);
  }
  fetchData(tableName);
  return data;
}


// delete data
export async function DeleteData( tableName:string, id: number) {
  const { data, error } = await supabase
    .from(tableName)
    .delete()
    .eq('id', id)
    .select()
    .single()

  if (error) {
    throw new Error(`fetch error: ${error.message}`);
  }
  fetchData(tableName);
  return data;
}


