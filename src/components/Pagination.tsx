"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
    const searchParams = useSearchParams();

    function buildUrl(page: number) {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", String(page));
        return `?${params.toString()}`;
    }

    if (totalPages <= 1) return null;

    return (
        <div className="mt-12 flex items-center justify-center gap-3">
            {currentPage > 1 ? (
                <Link
                    href={buildUrl(currentPage - 1)}
                    className="flex items-center gap-1 px-5 py-2.5 bg-white border border-nordic-dark/10 text-nordic-dark font-medium rounded-lg hover:border-mosque hover:text-mosque transition-all hover:shadow-md text-sm"
                >
                    <span className="material-icons text-sm">arrow_back</span>
                    Anterior
                </Link>
            ) : (
                <span className="flex items-center gap-1 px-5 py-2.5 bg-white border border-nordic-dark/5 text-nordic-dark/30 font-medium rounded-lg text-sm cursor-not-allowed">
                    <span className="material-icons text-sm">arrow_back</span>
                    Anterior
                </span>
            )}

            <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Link
                        key={page}
                        href={buildUrl(page)}
                        className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${page === currentPage
                                ? "bg-mosque text-white shadow-sm"
                                : "bg-white border border-nordic-dark/10 text-nordic-dark hover:border-mosque hover:text-mosque"
                            }`}
                    >
                        {page}
                    </Link>
                ))}
            </div>

            {currentPage < totalPages ? (
                <Link
                    href={buildUrl(currentPage + 1)}
                    className="flex items-center gap-1 px-5 py-2.5 bg-white border border-nordic-dark/10 text-nordic-dark font-medium rounded-lg hover:border-mosque hover:text-mosque transition-all hover:shadow-md text-sm"
                >
                    Siguiente
                    <span className="material-icons text-sm">arrow_forward</span>
                </Link>
            ) : (
                <span className="flex items-center gap-1 px-5 py-2.5 bg-white border border-nordic-dark/5 text-nordic-dark/30 font-medium rounded-lg text-sm cursor-not-allowed">
                    Siguiente
                    <span className="material-icons text-sm">arrow_forward</span>
                </span>
            )}
        </div>
    );
}
