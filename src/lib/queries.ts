import { supabase } from "./supabase";
import { Property } from "@/types/property";

const PER_PAGE = 8;

function mapRow(row: Record<string, unknown>): Property {
    return {
        id: row.id as string,
        title: row.title as string,
        location: row.location as string,
        price: Number(row.price),
        pricePerMonth: row.price_per_month as boolean | undefined,
        bedrooms: Number(row.bedrooms),
        bathrooms: Number(row.bathrooms),
        area: Number(row.area),
        imageUrl: row.image_url as string,
        status: row.status as "FOR SALE" | "FOR RENT",
        badges: row.badges as string[] | undefined,
    };
}

export async function getProperties(page: number = 1) {
    const from = (page - 1) * PER_PAGE;
    const to = from + PER_PAGE - 1;

    const { data, count, error } = await supabase
        .from("properties")
        .select("*", { count: "exact" })
        .eq("is_featured", false)
        .order("created_at", { ascending: false })
        .range(from, to);

    if (error) throw error;

    const totalPages = Math.ceil((count ?? 0) / PER_PAGE);
    return {
        properties: (data ?? []).map(mapRow),
        totalPages,
        currentPage: page,
        total: count ?? 0,
    };
}

export async function getFeaturedProperties(): Promise<Property[]> {
    const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("is_featured", true)
        .order("created_at", { ascending: false });

    if (error) throw error;
    return (data ?? []).map(mapRow);
}
