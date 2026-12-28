import { NextResponse } from 'next/server'
import fsPromises from 'fs/promises';
import path from 'path'

const filePath = path.join(process.cwd(), '/app/data/todos.json');

export async function Data (){
    const jsonData = await fsPromises.readFile(filePath);
    
    return JSON.parse(jsonData.toString());
}
export async function GET() {
    const res:Partial<Task[]> = await Data()
    return res;
}

export async function PUT(id:number){
    const todos = await Data()

    const valiedId = todos.filter((ele:Partial<Task>) => ele.id===id)

    if(!valiedId) return NextResponse.json({ "message": "Invalied Id!" })

    todos.map((element:Partial<Task>)=> {
        if(element.id==id){
            element.completed = !element.completed;
        }

    })
    const data = JSON.stringify(todos)       
    const jsonData = await fsPromises.writeFile(filePath,data)
    return Response.json(jsonData)    
}

export async function DELETE(id:number) {
    try{
        if(!id) return NextResponse.json({"message":"Task Id required!"})
        const res = await Data()
    
        const deleteValue = res.filter((ele:any)=>ele.id===id)
        if(!deleteValue) return NextResponse.json({"message":"Task Id not exsist !"})
        const index = res.indexOf(deleteValue.id)
        res.splice(index,1)
        const data = JSON.stringify(res)
        fsPromises.writeFile(filePath,data)
        return Response.json(res)
    }catch(error){
        throw error
    }

}

export async function POST(formData:any) {
    const {title,description}:Partial<Task> = formData

    const task = {
    "title": title,
    "description": description,
    "completed": false,
    "id": (Math.trunc(Math.random()*20)+13).toString(),
    }
    const res = await Data()
    res.push(task)
    
    const data = JSON.stringify(res)
    fsPromises.writeFile(filePath,data)
    return Response.json(res)
}

