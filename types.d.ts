type Employee = {
    first_name:string,
    last_name:string,
    email:string,
    number:string,
    gender:string,
    id:string,
    photo:string,

}

type Props = {
    params:{
        id:string
    }
}

type Error = {
    message:string
}

type ButtonProps = {
    varient:string,
    color:string,
    url:string,
    text:string,
    position:string,
    type:string,
}

type TextProps = {
    id:string,
    label:string,
    variant:string,
    name:string,
}

type Task = {
    id: number,
    title: string,
    description:string,
    completed: boolean,
}