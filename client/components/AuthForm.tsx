"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"

import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { toast } from "sonner"

// import your reusable FormField
import FormField from "@/components/FormField"
import { useRouter } from "next/navigation"

// Types
type FormType = "sign-in" | "sign-up"

// schema factory
const authFormSchema = (type: FormType) => {
  return z.object({
    name: type === "sign-up" ? z.string().min(3) : z.string().optional(),
    email: z.string().email(),
    password: z.string().min(6),
  })
}

const AuthForm = ({ type }: { type: FormType }) => {
  const formSchema = authFormSchema(type)
  const router=useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      if (type === "sign-up") {
        toast.success('Account created sucessfully.Please sign in')
        router.push('/sign-in')
      } else {
        toast.success('Sign in successfully');
        router.push('/')

      }
    } catch (error) {
      console.error(error)
      toast.error(`There was an error ${error}`)
    }
  }

  const isSignIn = type === "sign-in"

  return (
    <div className="flex items-center justify-center min-h-screen bg-background px-4">
      <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg rounded-2xl border shadow-lg bg-card p-6 sm:p-8">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center space-y-2">
          {/* Logo + Brand Name */}
          <div className="flex items-center gap-2">
            <Image src="/logo.svg" alt="logo" width={45} height={40} />
            <h2 className="text-lg sm:text-xl font-semibold text-primary">PrepWise</h2>
          </div>

          {/* Subtitle */}
          <span className="block text-xs sm:text-sm text-muted-foreground">
            Practice Job Interview with AI
          </span>
        </div>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-5">
            {!isSignIn && (
              <FormField
                control={form.control}
                name="name"
                label="Name"
                placeholder="Your name"
                description="This will be your display name."
              />
            )}

            <FormField
              control={form.control}
              name="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
            />

            <FormField
              control={form.control}
              name="password"
              label="Password"
              type="password"
              placeholder="••••••••"
            />

            <Button className="w-full" type="submit">
              {isSignIn ? "Sign in" : "Create an Account"}
            </Button>
          </form>
        </Form>

        {/* Toggle link */}
        <p className="text-center text-xs sm:text-sm mt-4">
          {isSignIn ? "No account yet?" : "Have an account already?"}
          <Link
            href={!isSignIn ? "/sign-in" : "/sign-up"}
            className="font-bold text-primary ml-1"
          >
            {!isSignIn ? "Sign in" : "Sign up"}
          </Link>
        </p>
      </div>
    </div>
  )
}

export default AuthForm
