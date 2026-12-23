"use client";

import { useState } from "react";
import { Link, Button, Dropdown, Avatar, Label } from "@heroui/react";
import { ArrowRightFromSquare, Gear, Heart, Persons } from "@gravity-ui/icons";
import { authClient } from "@/lib/auth-client";
import { useParams, usePathname } from "next/navigation";

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { data: session } = authClient.useSession()
    const user = session?.user
    // console.log(user)
    const pathName = usePathname()
    console.log(pathName)
    const logOut = async () => {
        await authClient.signOut();
    }

    if (pathName.includes('dashboard')) {
        return null
    }

    return (
        <nav className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur-lg">
            <header className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Left: Mobile Menu Toggle + Brand Logo */}
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 hover:text-gray-900 md:hidden"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className="sr-only">Menu</span>
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>

                    <Link href="/" className="flex items-center gap-2.5 no-underline">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0d5c50]">
                            <svg
                                width="20"
                                height="14"
                                viewBox="0 0 20 14"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M3 12L6.5 2H11L7.5 12H3Z" fill="white" />
                                <path d="M10.5 12L14 2H18.5L15 12H10.5Z" fill="white" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-gray-900">
                            RideRent.
                        </span>
                    </Link>
                </div>

                {/* Center: Desktop Navigation Links */}
                <ul className="hidden items-center gap-8 md:flex">
                    <li>
                        <Link
                            href="/vehicles"
                            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/become-owner"
                            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
                        >
                            Browse vehicles
                        </Link>
                    </li>
                </ul>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <button
                        type="button"
                        aria-label="Favorites"
                        className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
                    >
                        <Heart className="h-5 w-5" />
                    </button>
                    {
                        user ? <Dropdown>
                            <Dropdown.Trigger className="rounded-full">
                                <Avatar>
                                    <Avatar.Image
                                        alt="Junior Garcia"
                                        src={user.image}
                                    />
                                    <Avatar.Fallback delayMs={600}>JD</Avatar.Fallback>
                                </Avatar>
                            </Dropdown.Trigger>
                            <Dropdown.Popover>
                                <div className="px-3 pt-3 pb-1">
                                    <div className="flex items-center gap-2">
                                        <Avatar size="sm">
                                            <Avatar.Image
                                                alt="Jane"
                                                src={user.image}
                                            />
                                            <Avatar.Fallback delayMs={600}>JD</Avatar.Fallback>
                                        </Avatar>
                                        <div className="flex flex-col gap-0">
                                            <p className="text-sm leading-5 font-medium">{user.name}</p>
                                            <p className="text-xs leading-none text-muted">{user.email}</p>
                                        </div>
                                    </div>
                                </div>
                                <Dropdown.Menu>
                                    {
                                        user.role == 'customer' ? <>

                                            <Dropdown.Item id="profile" textValue="Profile">
                                                <Label>Profile</Label>
                                            </Dropdown.Item>
                                            <Dropdown.Item id="logout" textValue="Logout" variant="danger" onClick={logOut}>
                                                <div className="flex w-full items-center justify-between gap-2">
                                                    <Label>Log Out</Label>
                                                    <ArrowRightFromSquare className="size-3.5 text-danger" />
                                                </div>
                                            </Dropdown.Item>
                                        </>
                                            :
                                            <>
                                                <Dropdown.Item id="dashboard" textValue="Dashboard">
                                                    <Link href={`/dashboard/${user?.role}/overview`}>

                                                        <Label>Dashboard</Label>
                                                    </Link>
                                                </Dropdown.Item>
                                                <Dropdown.Item id="profile" textValue="Profile">
                                                    <Label>Profile</Label>
                                                </Dropdown.Item>
                                                <Dropdown.Item id="logout" textValue="Logout" variant="danger" onClick={logOut}>
                                                    <div className="flex w-full items-center justify-between gap-2">
                                                        <Label>Log Out</Label>
                                                        <ArrowRightFromSquare className="size-3.5 text-danger" />
                                                    </div>
                                                </Dropdown.Item>
                                            </>
                                    }
                                </Dropdown.Menu>
                            </Dropdown.Popover>
                        </Dropdown> : <><Link href="/auth/login">
                            <Button
                                variant="outline"
                                className="hidden h-9 rounded-lg border-gray-200 px-4 text-sm font-medium text-gray-800 hover:bg-gray-50 sm:inline-flex"
                            >
                                Log in
                            </Button>
                        </Link>
                            <Link href="/auth/singup">
                                <Button className="h-9 rounded-lg border-0 bg-[#0d5c50] px-4 text-sm font-medium text-white hover:bg-[#0a4a40]">
                                    Sign up
                                </Button>
                            </Link></>
                    }
                </div>
            </header>

            {/* Mobile Dropdown Menu */}
            {isMenuOpen && (
                <div className="border-t border-gray-100 bg-white md:hidden">
                    <ul className="flex flex-col gap-1 p-4">
                        <li>
                            <Link
                                href="/vehicles"
                                className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                            >
                                Browse vehicles
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/become-owner"
                                className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                            >
                                Become an owner
                            </Link>
                        </li>
                        <li className="mt-2 pt-2 border-t border-gray-100 sm:hidden">
                            <Button
                                variant="outline"
                                className="h-9 w-full rounded-lg border-gray-200 text-sm font-medium text-gray-800 hover:bg-gray-50"
                            >
                                Log in
                            </Button>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
}