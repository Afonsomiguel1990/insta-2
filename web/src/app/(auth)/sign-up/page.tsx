"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import { GuestGuard } from "@/components/auth/GuestGuard";
import { EmailAuthModal } from "@/components/auth/EmailAuthModal";

export default function SignUpPage() {
  const [showEmailModal, setShowEmailModal] = useState(false);

  return (
    <GuestGuard>
      <div className="flex min-h-screen flex-col bg-background-dark px-4 py-8 text-white">
        {/* Header/Logo */}
        <div className="flex items-center justify-center pt-8 pb-6">
          <svg
            fill="none"
            height="32"
            viewBox="0 0 24 24"
            width="32"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
              fill="white"
              fillOpacity="0.9"
            />
            <path
              d="M12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6ZM12 16C9.79 16 8 14.21 8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16Z"
              fill="#ad2bee"
            />
          </svg>
          <span className="ml-2 text-xl font-bold text-white">Branda</span>
        </div>

        {/* Hero Section */}
        <div className="flex-grow flex flex-col justify-center">
          <div className="flex w-full justify-center py-6">
            <div className="w-full max-w-[300px] overflow-hidden bg-[#1c1022] aspect-[3/2] rounded-xl flex">
              <div
                className="w-full bg-center bg-no-repeat bg-cover"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCA2jJ9I7EpJFtBYFTp4vZ-TZnBN4rCTtVflzzsdyDIFc4ZFaff2JPWVVbz5vtfYq6fyi487W18fDXRk6ylEOFTldYsMZw-xCbAbQSPVJQLO8kbDkPlQMwad4stVuaKORMMy4pKOptGeyqpkilcWx_-nMEGsW8pNuXmpNnqi6eZX4GFfBGjvmdVGV4YT6eMoTdrhViBBsv76PgAKxKHfM9cq9HgJSOonEVG_bFggMfnCNTVUPsh34v7wWWS9cn8SsCxb_86jnoB5g")',
                }}
              />
            </div>
          </div>
          <h1 className="text-white tracking-tight text-3xl font-bold leading-tight text-center pb-2 pt-4">
            Create Amazing Content
          </h1>
          <p className="text-slate-300 text-base font-normal leading-normal pb-3 text-center px-4">
            Começa a gerar conteúdo em poucos cliques
          </p>
        </div>

        {/* Action Section */}
        <div className="flex flex-col gap-3 py-4">
          <div className="flex px-0">
            <Button className="w-full" onClick={() => setShowEmailModal(true)}>
              <span className="truncate">Continue with Email</span>
            </Button>
          </div>
          <p className="text-slate-400 text-sm font-normal leading-normal py-2 px-4 text-center">
            or
          </p>
          {/* Social Login Buttons */}
          <div className="flex flex-col gap-3">
            <GoogleSignInButton />
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center justify-center pt-6 pb-4">
          <p className="text-slate-300 text-sm text-center">
            By continuing, you agree to Branda&apos;s{" "}
            <a className="font-semibold text-primary" href="#">
              Terms of Service
            </a>{" "}
            and{" "}
            <a className="font-semibold text-primary" href="#">
              Privacy Policy
            </a>
            .
          </p>
          <p className="text-center text-sm text-text-muted mt-4">
            Já tens conta?{" "}
            <Link href="/sign-in" className="font-semibold text-white">
              Entrar
            </Link>
          </p>
        </div>
        <EmailAuthModal
          isOpen={showEmailModal}
          onClose={() => setShowEmailModal(false)}
          mode="signup"
        />
      </div>
    </GuestGuard>
  );
}

