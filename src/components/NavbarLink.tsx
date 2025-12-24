import Link from "next/link";
import React from "react";

interface NavbarLinkProps {
  href: string;
  children: React.ReactNode;
}

export default function NavbarLink({ href, children }: NavbarLinkProps) {
  return (
    <Link
      href={href}
      className="p-3 m-3 box-border border-1 hover:bg-blue-500 active:bg-red-500"
    >
      {children}
    </Link>
  );
}
