
import express from "express"
const app = express()
app.use(express.json())

let todos=[]
app.post("/todo/create",(req,res)=>{
    const {todo} = req.body
    const id = parseInt(req.body.id)
    if(!id){
        return res.send("ID cannot be empty")
    }
    for ( let i = 0; i <todos.length; i++){
        if(todos[i].id ===id ){
            return res.send("Given id is already created " + id)
        }

    }
    if(!todo || todo.trim() === ""){
        return res.send("Array is empty")
    }
   
    let newtodo ={
        title  : todo,
        id : id
    }
    todos.push(newtodo)
     res.send("Todo added successfully");
})





app.listen(3000)




