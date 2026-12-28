'use client'
import Link from "next/link"
import Button from '@mui/material/Button';
export default function ButtonComponent(props:any) {
    const {varient,color,text,url,position,topSpace,type} = props;
    return (
        <Button variant={varient} color={color} style={{marginTop:topSpace}}>
            <Link href={url}>{text}</Link>
        </Button>
    )
}