"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Auth() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const switchForm = () => {
    setIsSignUp(!isSignUp);
  };
  return (
    <>
      <div className="flex min-h-screen mt-7">
        <div className="w-full max-w-3xl mx-auto flex flex-col lg:flex-row p-3">
          <div>
            <div className="mb-8 lg:mb-12" onClick={() => router.push("/")}>
              <ArrowLeftIcon className="text-gray-600 h-6 w-6 sm:h-8 sm:w-8  cursor-pointer" />
            </div>
            <h2 className="text-blue-700 text-3xl font-bold lg:text-6xl mb-5">
              {isSignUp ? "Sign Up " : "Sign in "}
            </h2>
            {/* form */}
            <div className="flex items-center mt-4 sm:mt-5 text-gray-600 justify-center">
              <p className="text-sm">
                {isSignUp ? "Already a member?" : "Create new account!"}
              </p>
              <Button
                className="font-bold cursor-pointer"
                variant="link"
                onClick={switchForm}
              >
                {isSignUp ? "sign in" : "sign up"}
              </Button>
              <Button class>
                on
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
