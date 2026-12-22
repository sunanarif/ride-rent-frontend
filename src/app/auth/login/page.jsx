"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

const LogInPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  const onSubmit =async(e)=>{

    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const user = Object.fromEntries(formData.entries())
    const { data, error } = await authClient.signIn.email({
    email: user.email, // required, The email address of the user.
    password: user.password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
   
    callbackURL: "/", // An optional URL to redirect to after the user signs in. (optional)
});
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-50 p-4 sm:p-6">
      {/* Main Card Container */}
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-2">
        {/* Left Column: Image & Text Overlay */}
        <div className="relative hidden min-h-[540px] flex-col justify-end overflow-hidden bg-[#091821] p-8 md:flex lg:p-10">
          <Image
            src="/assets/Car Banner.webp"
            alt="RideRent SUV by the coast"
            fill
            priority
            className="object-cover object-center"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#091821]/95 via-[#091821]/45 to-[#091821]/20" />

          <div className="relative z-10">
            <h2 className="text-3xl font-bold leading-tight text-white lg:text-4xl">
              Your rides, in one place.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-300">
              Manage your profile, find saved rides, and review bookings.
            </p>
          </div>
        </div>

        {/* Right Column: Login Form */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0d5c50]">
              Customer Account
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Log in
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Prototype only. Use sample credentials, not a real password.
            </p>
          </div>

          <Form className="flex w-full flex-col gap-5" onSubmit={onSubmit}>
            {/* Email Field */}
            <TextField
              isRequired
              name="email"
              type="email"
              className="flex flex-col gap-1.5"
              validate={(value) => {
                if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                  return "Please enter a valid email address";
                }
                return null;
              }}
            >
              <Label className="text-sm font-semibold text-gray-800">
                Email address
              </Label>
              <Input
                placeholder="rider@example.com"
                className="h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0d5c50] focus:outline-none focus:ring-2 focus:ring-[#0d5c50]/15"
              />
              <FieldError className="text-xs text-red-500" />
            </TextField>

            {/* Password Field with Eye Icon */}
            <TextField
              isRequired
              minLength={8}
              name="password"
              type={isVisible ? "text" : "password"}
              className="flex flex-col gap-1.5"
              validate={(value) => {
                if (value.length < 8) {
                  return "Password must be at least 8 characters";
                }
                if (!/[A-Z]/.test(value)) {
                  return "Password must contain at least one uppercase letter";
                }
                if (!/[0-9]/.test(value)) {
                  return "Password must contain at least one number";
                }
                return null;
              }}
            >
              <Label className="text-sm font-semibold text-gray-800">
                Password
              </Label>
              <div className="relative flex w-full items-center">
                <Input
                  placeholder="Enter your password"
                  className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-3.5 pr-11 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0d5c50] focus:outline-none focus:ring-2 focus:ring-[#0d5c50]/15"
                />
                <button
                  type="button"
                  onClick={() => setIsVisible(!isVisible)}
                  aria-label={isVisible ? "Hide password" : "Show password"}
                  className="absolute right-3 flex items-center justify-center text-gray-500 transition-colors hover:text-gray-800"
                >
                  {isVisible ? (
                    <EyeSlash className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              <Description className="text-xs leading-relaxed text-gray-500">
                Use at least 8 characters with 1 uppercase and 1 number. Demo
                passwords are not stored or verified.
              </Description>
              <FieldError className="text-xs text-red-500" />
            </TextField>

            {/* Submit Button */}
            <Button
              type="submit"
              className="mt-2 h-11 w-full rounded-lg border-0 bg-[#0d5c50] text-sm font-semibold text-white transition-colors hover:bg-[#0a4a40]"
            >
              Log in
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

          {/* Footer Link */}
          <p className="mt-6 text-sm text-gray-500">
            New to RideRent?{" "}
            <Link
              href="/signup"
              className="font-semibold text-[#0d5c50] hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LogInPage;