import NavbarLink from "./NavbarLink";

export default function Navbar() {
  return (
    <header className="flex justify-end m-5">
      <NavbarLink href="/">YourMangaList</NavbarLink>
      <NavbarLink href="/about">About</NavbarLink>
    </header>
  );
}
