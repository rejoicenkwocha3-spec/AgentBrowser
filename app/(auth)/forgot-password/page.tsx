import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthForm } from "@/components/site/AuthForm";
export const metadata: Metadata = { title: "Account" };
export default function Page() { return <Suspense><AuthForm mode="forgot" /></Suspense>; }
