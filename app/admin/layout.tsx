import { ReactNode } from "react";
import Navbar from "@/components/Navbar";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <h1 className="text-3xl font-light text-nordic-dark mb-6">Admin Dashboard</h1>
                {children}
            </div>
        </>
    );
}
