"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeSlash, Person, Car } from "@gravity-ui/icons";
import { FcGoogle } from "react-icons/fc";
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

const inputClass =
  "h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0d5c50] focus:outline-none focus:ring-2 focus:ring-[#0d5c50]/15";

const roles = [
  { id: "customer", label: "Customer", hint: "Rent cars & bikes", Icon: Person },
  { id: "owner", label: "Owner", hint: "List my vehicles", Icon: Car },
];

export default function SingInPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [role, setRole] = useState("customer");


  const onSubmit = async (e) => {
    e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const user = Object.fromEntries(formData.entries())
        // console.log(user);
        const { data, error } = await authClient.signUp.email({
            name: user.name, // required
            email: user.email,
            password: user.password, // required
            image: user.image,
            role:user.role,
            isBlock:false,
        });
        if (data.token) {
          redirect('/')
        }
    console.log(data.user)
    console.log(error)


  }


  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-2">
        {/* Left Banner */}
        <div className="relative hidden flex-col justify-end bg-[#091821] p-10 md:flex">
          <Image src="/assets/Car Banner.webp" alt="RideRent SUV" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091821]/95 via-[#091821]/45 to-transparent" />
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-white">Your rides, in one place.</h2>
            <p className="mt-3 max-w-sm text-sm text-gray-300">
              Manage your profile, find saved rides, and review bookings.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0d5c50]">
            {role === "customer" ? "Customer Account" : "Owner Account"}
          </p>
          <h1 className="mt-1 mb-6 text-3xl font-extrabold text-gray-900">Create Your Account</h1>

          <Form className="flex flex-col gap-4" onSubmit={onSubmit}>
            {/* Role Selector */}
            <input type="hidden" name="role" value={role} />
            <div className="grid grid-cols-2 gap-3">
              {roles.map(({ id, label, hint, Icon }) => {
                const active = role === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRole(id)}
                    className={`flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition ${active
                        ? "border-[#0d5c50] bg-[#0d5c50]/5 ring-1 ring-[#0d5c50]"
                        : "border-gray-200 hover:bg-gray-50"
                      }`}
                  >
                    <Icon className={`h-5 w-5 ${active ? "text-[#0d5c50]" : "text-gray-500"}`} />
                    <span className={`text-sm font-semibold ${active ? "text-[#0d5c50]" : "text-gray-900"}`}>
                      {label}
                    </span>
                    <span className="text-xs text-gray-500">{hint}</span>
                  </button>
                );
              })}
            </div>

            <TextField isRequired name="name" type="text" className="flex flex-col gap-1">
              <Label className="text-sm font-semibold text-gray-800">Name</Label>
              <Input placeholder="Enter your Name" className={inputClass} />
              <FieldError className="text-xs text-red-500" />
            </TextField>

            <TextField isRequired name="url" type="url" className="flex flex-col gap-1">
              <Label className="text-sm font-semibold text-gray-800">Image</Label>
              <Input placeholder="Image Url" className={inputClass} />
              <FieldError className="text-xs text-red-500" />
            </TextField>

            <TextField
              isRequired
              name="email"
              type="email"
              className="flex flex-col gap-1"
              validate={(v) =>
                /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(v)
                  ? null
                  : "Please enter a valid email address"
              }
            >
              <Label className="text-sm font-semibold text-gray-800">Email address</Label>
              <Input placeholder="rider@example.com" className={inputClass} />
              <FieldError className="text-xs text-red-500" />
            </TextField>

            <TextField
              isRequired
              minLength={8}
              name="password"
              type={isVisible ? "text" : "password"}
              className="flex flex-col gap-1"
              validate={(v) => {
                if (v.length < 8) return "Password must be at least 8 characters";
                if (!/[A-Z]/.test(v)) return "Password must contain at least one uppercase letter";
                if (!/[0-9]/.test(v)) return "Password must contain at least one number";
                return null;
              }}
            >
              <Label className="text-sm font-semibold text-gray-800">Password</Label>
              <div className="relative flex items-center">
                <Input placeholder="Enter your password" className={`${inputClass} pr-11`} />
                <button
                  type="button"
                  onClick={() => setIsVisible(!isVisible)}
                  aria-label={isVisible ? "Hide password" : "Show password"}
                  className="absolute right-3 text-gray-500 hover:text-gray-800"
                >
                  {isVisible ? <EyeSlash className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <Description className="text-xs text-gray-500">
                Use at least 8 characters with 1 uppercase and 1 number.
              </Description>
              <FieldError className="text-xs text-red-500" />
            </TextField>

            <Button type="submit" className="mt-1 h-11 w-full rounded-lg bg-[#0d5c50] text-white hover:bg-[#0a4a40]">
              Create Account
            </Button>
          </Form>

          {/* Divider + Google */}
          <div className="my-5 flex items-center gap-3 text-xs uppercase text-gray-400">
            <div className="h-px flex-1 bg-gray-200" />
            or
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <Button
            type="button"
            variant="outline"
            className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border-gray-200 text-gray-800 hover:bg-gray-50"
          >
            <FcGoogle className="h-5 w-5" />
            Continue with Google
          </Button>

          <p className="mt-6 text-sm text-gray-500">
            New to RideRent?{" "}
            <Link href="/auth/singup" className="font-semibold text-[#0d5c50] hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}