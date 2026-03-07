"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function togglePropertyFeatured(propertyId: string, currentStatus: boolean) {
    if (!currentStatus) {
        // Check how many are currently featured
        const { count, error: countError } = await supabaseAdmin
            .from("properties")
            .select("id", { count: "exact", head: true })
            .eq("is_featured", true);

        if (countError) return { success: false, error: "Failed to check current featured count." };
        if (count && count >= 3) {
            return { success: false, error: "You can only have up to 3 featured properties. Unfeature another one first." };
        }
    }

    // Update
    const { error } = await supabaseAdmin
        .from("properties")
        .update({ is_featured: !currentStatus })
        .eq("id", propertyId);

    if (error) {
        return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin");
    return { success: true };
}
