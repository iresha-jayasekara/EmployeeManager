import { throws } from 'assert';
import {promises as fs} from 'fs'

import { NextResponse } from 'next/server'

export async function Data (){
    const file = await fs.readFile(process.cwd() + '/app/data/employees.json', 'utf8');
    return JSON.parse(file)
}
export async function GET() {
    const res:Employee[] = await Data()
    return NextResponse.json(res)
}





export async function validation(data:Partial<Employee>){
    const {first_name,last_name,email,number,gender,id}:any = data
    const errors =[]
    if(!first_name) errors.push("First Name required !")
    const letters = /^[A-Za-z]+$/;
    if(first_name){
        if(!first_name.match(letters)) errors.push("First Name take letters only !")
    }
    
    if(!last_name) errors.push("Last Name required !")  
    if(last_name){
        if(!last_name.match(letters)) errors.push("Last Name take letters only !")
    }  
    
    const mailFormat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if(email && !email.match(mailFormat)) errors.push("Email invalied !")
    const phoneFormat = "^(?:7|0|(?:\+94))[0-9]{9,10}$";
    if(number && !number.match(phoneFormat)) errors.push("Phone number invalied !")
    if(gender && ["M", "F"].indexOf(gender) === -1) errors.push("Gender invalied !")
    return errors

}

export async function POST(request:Request) {
    const {first_name,last_name,email,number,gender}:Partial<Employee> = await request.json()
    // const response = await validation(
    //     {
    //         "first_name":first_name,
    //         "last_name":last_name,
    //         "email":email,
    //         "number":number,
    //         "gender":gender,
    //     }
    // ).then((values)=>{
    //     if(values.length>0) return NextResponse.json({ "message": values })
        
    // })
    

    const employee = {
    "first_name": first_name,
    "last_name": last_name,
    "email": email,
    "number": number,
    "gender": gender,
    "id": (Math.trunc(Math.random()*20)+13).toString(),
    }
    const res = await Data()
    res.push(employee)
    
    const data = JSON.stringify(res)
    fs.writeFile(process.cwd() + '/app/data/employees.json',data)
    return Response.json(res)
}

export async function PUT(request:Request){
    const {first_name,last_name,email,number,gender,id}:Partial<Employee> = await request.json()
    validation(
        {
            "first_name":first_name,
            "last_name":last_name,
            "email":email,
            "number":number,
            "gender":gender,
        }
    )
    
    const res = await Data()

    const valiedId = res.filter((ele:Partial<Employee>) => ele.id===id)

    if(!valiedId) return NextResponse.json({ "message": "Invalied Id!" })

    res.map((element:Partial<Employee>)=> {
        if(element.id==id){
            element.first_name = first_name;
            element.last_name = last_name;
            element.email = email;
            element.number = number;
            element.gender = gender;
        }

    })
    const data = JSON.stringify(res)
    fs.writeFile(process.cwd() + '/app/data/employees.json',data)
    return Response.json(res)

}



export async function DELETE(request:Request) {
    try{
        const {id}:Partial<Employee> = await request.json()
        if(!id) return NextResponse.json({"message":"Employee Id required!"})
        const res = await Data()
    
        const deleteValue = res.filter((ele:any)=>ele.id===id)
        if(!deleteValue) return NextResponse.json({"message":"Employee Id not exsist !"})
        const index = res.indexOf(deleteValue.id)
        res.splice(index,1)
        const data = JSON.stringify(res)
        fs.writeFile(process.cwd() + '/app/data/employees.json',data)
        return Response.json(res)
    }catch(error){
        throw error
    }

}

