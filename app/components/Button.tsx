'use client'
import Link from "next/link"
import Button from '@mui/material/Button';

/** Pill-shaped button that navigates to another page. */
export default function ButtonComponent({ url, text }: { url: string, text: string }) {
    return (
        <Button component={Link} href={url} variant="contained" sx={{ borderRadius: 8, paddingX: 3 }}>
            {text}
        </Button>
    )
}
