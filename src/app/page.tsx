"use client";

import Image from 'next/image';
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button"; // Assuming you have a button component
import { Chrome, Mail } from 'lucide-react';
import { Logo } from "@/components/logo";
import Link from 'next/link';
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  const { setTheme, theme } = useTheme();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />

      <div className="container relative z-10 min-h-screen items-center justify-center flex flex-row">

        <div className="flex-1 flex-col items-center text-center justify-items-center ">
          <Logo className="mb-8 h-12 justify-center" />
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
            Meet <span className="bg-gradient-to-r from-primary to-accent/80 bg-clip-text text-transparent">Eva</span>,
            <br />
            Your Virtual Companion
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground justify-center text-center">
            Engage in meaningful conversations, customize her personality, and explore a new dimension of companionship.
          </p>
        </div>
        <div className="flex-1 w-full flex-col items-center justify-items-center gap-6 ">
          <Image
            src="https://picsum.photos/600/600"
            alt="Eva AI Avatar"
            width={200}
            height={200}
            priority
            data-ai-hint="animated illustration"
            className="rounded-full object-cover shadow-2xl transition-all duration-500 hover:scale-105" />

          <Card className="w-full mt-6 max-w-sm flex-shrink-0 bg-card/80 backdrop-blur-sm animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-10 duration-500">
            <CardContent className="p-6">
              <div className="space-y-4">
                <h2 className="text-center text-2xl font-semibold text-foreground font-headline">Get Started</h2>
                <p className="text-center text-sm text-muted-foreground">
                  Create an account or sign in to begin your journey with Eva.
                </p>
                <div className="flex flex-col space-y-3">
                  <Button variant="outline" size="lg">
                    <Chrome className="mr-2" />
                    Sign in with Google
                  </Button>
                  <Button variant="outline" size="lg">
                    <Mail className="mr-2" />
                    Sign in with Email
                  </Button>
                </div>
                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or continue as guest</span>
                  </div>
                </div>
                <Link href="/chat">
                  <Button size="lg" className="w-full">
                    Enter Eva's World
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}