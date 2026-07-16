import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        {/* โลโก้ */}
        <Link href="#home" className="text-xl font-bold">
          Pattaraporn Warintarawej
        </Link>

        {/* เมนู Desktop */}
        <nav className="hidden items-center gap-1  md:flex">
          <Button
            variant="ghost"
            size="sm"
            className="text-md"
            nativeButton={false}
            render={<Link href="#home" />}
          >
            Home
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-md"
            nativeButton={false}
            render={<Link href="#about" />}
          >
            About
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-md"
            nativeButton={false}
            render={<Link href="#skills" />}
          >
            Skills
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-md"
            nativeButton={false}
            render={<Link href="#projects" />}
          >
            Projects
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-md"
            nativeButton={false}
            render={<Link href="#contact" />}
          >
            Contact
          </Button>
        </nav>

        {/* เมนู Mobile (hamburger) — render เป็น <button> จริง ไม่ต้องใส่ nativeButton */}
        <Sheet>
          <SheetTrigger
            className="md:hidden"
            render={<Button variant="ghost" size="icon" />}
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle className="text-left">Pattarapon</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1">
              <Button
                variant="ghost"
                className="justify-start text-base"
                nativeButton={false}
                render={<Link href="#home" />}
              >
                Home
              </Button>
              <Button
                variant="ghost"
                className="justify-start text-base"
                nativeButton={false}
                render={<Link href="#about" />}
              >
                About
              </Button>
              <Button
                variant="ghost"
                className="justify-start text-base"
                nativeButton={false}
                render={<Link href="#skills" />}
              >
                Skills
              </Button>
              <Button
                variant="ghost"
                className="justify-start text-base"
                nativeButton={false}
                render={<Link href="#projects" />}
              >
                Projects
              </Button>
              <Button
                variant="ghost"
                className="justify-start text-base"
                nativeButton={false}
                render={<Link href="#contact" />}
              >
                Contact
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}