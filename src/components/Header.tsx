'use client'

import Container from "./Container";
import Link from "next/link";

export default function Header() {

  return (
    <header className="p-4">
        <Container className="flex gap-2 items-center justify-center py-3 px-4 font-semibold text-[18px] tracking-tight">
            <Link href="/" >Home</Link>  
            <Link href="/saved">Saved</Link>
        </Container>
    </header>
  );
}
