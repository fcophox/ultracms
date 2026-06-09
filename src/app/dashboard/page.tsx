import Image from "next/image";
import { createClient } from "@/utils/supabase/server";

export const revalidate = 0; // Disable caching for the admin dashboard so it's always real-time

export default async function DashboardPage() {
  const supabase = await createClient();

  // Fetch articles count safely
  let articlesCount = 0;
  try {
    const { count, error } = await supabase
      .from("articles")
      .select("*", { count: "exact", head: true });
    if (!error && count !== null) {
      articlesCount = count;
    }
  } catch (e) {
    console.error("Error fetching articles count:", e);
  }

  // Fetch services count safely (handles table not existing yet)
  let servicesCount = 0;
  let usingMockServicesCount = false;
  try {
    const { count, error } = await supabase
      .from("services")
      .select("*", { count: "exact", head: true });
    
    if (error) {
      if (error.code === "42P01" || error.message?.includes("relation \"services\" does not exist")) {
        usingMockServicesCount = true;
        servicesCount = 4; // Mock services count
      } else {
        console.error("Error fetching services count:", error);
      }
    } else if (count !== null) {
      servicesCount = count;
    }
  } catch (e) {
    console.error("Error catching services count:", e);
    usingMockServicesCount = true;
    servicesCount = 4;
  }

  // Fetch contact messages count safely
  let contactsCount = 0;
  try {
    const { count, error } = await supabase
      .from("contact_messages")
      .select("*", { count: "exact", head: true });
    if (!error && count !== null) {
      contactsCount = count;
    }
  } catch (e) {
    console.error("Error fetching contact messages count:", e);
  }

  // Fetch top articles by likes safely
  let topArticles: any[] = [];
  try {
    const { data, error } = await supabase
      .from("articles")
      .select("title, category, likes, image_url")
      .order("likes", { ascending: false })
      .limit(10);
    
    if (!error && data) {
      topArticles = data;
    }
  } catch (e) {
    console.error("Error fetching top articles:", e);
  }

  const fallbackImage = "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=100&h=100&q=80";

  return (
    <div className="px-12 pb-20 pt-4">
      {/* Content Summary */}
      <div className="mb-12">
        <h2 className="text-base font-semibold text-foreground mb-6">Resumen de Contenido</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border/60 rounded-xl overflow-hidden bg-surface">
          <div className="p-6 border-b md:border-b-0 md:border-r border-border/60 flex flex-col justify-between h-[120px]">
            <span className="text-xs font-medium text-muted">Artículos Totales</span>
            <span className="text-[28px] font-semibold text-foreground">{articlesCount}</span>
          </div>
          <div className="p-6 border-b md:border-b-0 md:border-r border-border/60 flex flex-col justify-between h-[120px]">
            <span className="text-xs font-medium text-muted">Servicios Ofrecidos</span>
            <span className="text-[28px] font-semibold text-foreground">
              {servicesCount}
              {usingMockServicesCount && <span className="text-[10px] text-yellow-400 font-normal ml-2">(Demo)</span>}
            </span>
          </div>
          <div className="p-6 flex flex-col justify-between h-[120px]">
            <span className="text-xs font-medium text-muted">Mensajes de Contacto</span>
            <span className="text-[28px] font-semibold text-foreground">{contactsCount}</span>
          </div>
        </div>
      </div>

      {/* Top Content by Likes */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-semibold text-foreground">Artículos Más Populares</h2>
          <span className="text-xs text-muted">Ordenados por número de "Likes"</span>
        </div>
        <div className="border border-border/60 rounded-xl bg-surface overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[auto_1fr_150px_100px] gap-4 px-6 py-4 border-b border-border/60 bg-surface">
            <div className="col-span-2 text-xs font-medium text-muted">Título</div>
            <div className="text-xs font-medium text-muted">Categoría</div>
            <div className="text-xs font-medium text-muted text-right pr-4">Likes</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-zinc-800/60">
            {topArticles.length === 0 ? (
              <div className="px-6 py-8 text-center text-sm text-muted/80">
                No hay artículos publicados o con likes actualmente.
              </div>
            ) : (
              topArticles.map((item, index) => (
                <div key={index} className="grid grid-cols-[40px_1fr_150px_100px] items-center gap-4 px-6 py-4 hover:bg-surface/30 transition-colors">
                  <div className="w-10 h-10 rounded overflow-hidden relative border border-border">
                    <Image 
                      src={item.image_url || fallbackImage} 
                      alt={item.title} 
                      fill 
                      className="object-cover" 
                      sizes="40px" 
                    />
                  </div>
                  <div className="text-[13px] text-foreground/90 font-medium truncate pr-4">
                    {item.title}
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-medium bg-surface/50 text-foreground/80 border border-border/80">
                      {item.category || "General"}
                    </span>
                  </div>
                  <div className="text-[13px] font-semibold text-foreground text-right pr-4">
                    {item.likes ?? 0}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
