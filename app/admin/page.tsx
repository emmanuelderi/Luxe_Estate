import { supabase } from "@/lib/supabase";
import { Property } from "@/types/property";
import AdminClient from "./AdminClient";

export default async function AdminPage() {
    const { data: featuredData } = await supabase
        .from("properties")
        .select("*")
        .eq("is_featured", true)
        .order("created_at", { ascending: false });

    const { data: otherData } = await supabase
        .from("properties")
        .select("*")
        .eq("is_featured", false)
        .order("created_at", { ascending: false });

    const mapRow = (row: any): Property => ({
        id: row.id,
        title: row.title,
        location: row.location,
        price: row.price,
        pricePerMonth: row.price_per_month,
        bedrooms: row.bedrooms,
        bathrooms: row.bathrooms,
        area: row.area,
        imageUrl: row.image_url,
        status: row.status,
        badges: row.badges,
    });

    const featured = (featuredData || []).map(mapRow);
    const other = (otherData || []).map(mapRow);

    return <AdminClient featured={featured} other={other} />;
}
