"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Wrench, 
  Search, 
  PenTool, 
  Terminal, 
  Rocket, 
  Lightbulb, 
  Zap, 
  LineChart, 
  Send,
  Plus,
  Edit,
  Trash2,
  Loader2,
  Database,
  CheckCircle2,
  AlertTriangle,
  X
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { EmptyState } from "@/components/empty-state";

interface Service {
  id: string;
  title: string;
  title_en: string | null;
  description: string | null;
  description_en: string | null;
  icon: string;
  status: "published" | "draft";
  created_at?: string;
}

// Icon mapper for dynamic Lucide Icons
const iconMap: Record<string, any> = {
  Wrench,
  Search,
  PenTool,
  Terminal,
  Rocket,
  Lightbulb,
  Zap,
  LineChart,
  Send
};

export default function ServicesDashboardPage() {
  const supabase = createClient();
  
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasDatabaseError, setHasDatabaseError] = useState(false);
  
  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentService, setCurrentService] = useState<Partial<Service> | null>(null);
  
  // Alert modal
  const [alertConfig, setAlertConfig] = useState<{ isOpen: boolean; type: "success" | "error" | "warning"; title: string; message: string }>({
    isOpen: false,
    type: "success",
    title: "",
    message: ""
  });

  const getMockServices = (): Service[] => [
    { 
      id: "mock-1", 
      title: "Prototipado Vibe Coding de MVP", 
      title_en: "MVP Vibe Coding Prototyping", 
      description: "Construcción ultra rápida de productos mínimos viables impulsada por IA y frameworks modernos.", 
      description_en: "Ultra fast building of minimum viable products powered by AI and modern frameworks.", 
      icon: "Rocket", 
      status: "published" 
    },
    { 
      id: "mock-2", 
      title: "Facilitación de Talleres UX", 
      title_en: "UX Workshop Facilitation", 
      description: "Talleres dinámicos para alinear equipos, definir arquitectura de información e idear flujos de usuarios.", 
      description_en: "Dynamic workshops to align teams, define information architecture and sketch user flows.", 
      icon: "Lightbulb", 
      status: "published" 
    },
    { 
      id: "mock-3", 
      title: "Desarrollo de Productos Digitales", 
      title_en: "Digital Product Development", 
      description: "Codificación modular con Next.js y sistemas de diseño a medida enfocados en el rendimiento.", 
      description_en: "Modular coding with Next.js and custom design systems focused on high performance.", 
      icon: "Terminal", 
      status: "published" 
    },
    { 
      id: "mock-4", 
      title: "Consultoría de IA e Innovación", 
      title_en: "AI & Innovation Consulting", 
      description: "Consultoría estratégica para integrar LLMs y flujos inteligentes en la experiencia de tus usuarios.", 
      description_en: "Strategic consulting to integrate LLMs and smart flows into your user experience.", 
      icon: "Zap", 
      status: "published" 
    }
  ];

  const fetchServices = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("created_at", { ascending: false });
        
      if (error) {
        // Handle relation does not exist error
        if (error.code === "42P01" || error.message?.includes("relation \"services\" does not exist")) {
          setHasDatabaseError(true);
          setServices(getMockServices());
        } else {
          throw error;
        }
      } else {
        setHasDatabaseError(false);
        setServices(data || []);
      }
    } catch (error) {
      console.error("Error fetching services:", error);
      setHasDatabaseError(true);
      setServices(getMockServices());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openAddModal = () => {
    setCurrentService({
      title: "",
      title_en: "",
      description: "",
      description_en: "",
      icon: "Wrench",
      status: "published"
    });
    setIsFormOpen(true);
  };

  const openEditModal = (service: Service) => {
    setCurrentService(service);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentService?.title) return;

    setIsSaving(true);
    try {
      if (hasDatabaseError) {
        // Simulation Mode
        if (currentService.id) {
          // Edit
          setServices(services.map(s => s.id === currentService.id ? (currentService as Service) : s));
        } else {
          // Add
          const newMock: Service = {
            ...(currentService as Service),
            id: `mock-${Date.now()}`
          };
          setServices([newMock, ...services]);
        }
        
        setIsFormOpen(false);
        setAlertConfig({
          isOpen: true,
          type: "success",
          title: "Acción Simulada",
          message: "El servicio fue actualizado localmente con éxito. Crea la tabla en Supabase para persistir cambios reales."
        });
      } else {
        // Real Supabase Operation
        if (currentService.id) {
          // Update
          const { error } = await supabase
            .from("services")
            .update({
              title: currentService.title,
              title_en: currentService.title_en || null,
              description: currentService.description || null,
              description_en: currentService.description_en || null,
              icon: currentService.icon || "Wrench",
              status: currentService.status || "published",
              updated_at: new Date().toISOString()
            })
            .eq("id", currentService.id);

          if (error) throw error;
        } else {
          // Insert
          const { error } = await supabase
            .from("services")
            .insert([
              {
                title: currentService.title,
                title_en: currentService.title_en || null,
                description: currentService.description || null,
                description_en: currentService.description_en || null,
                icon: currentService.icon || "Wrench",
                status: currentService.status || "published"
              }
            ]);

          if (error) throw error;
        }
        
        setIsFormOpen(false);
        fetchServices();
        setAlertConfig({
          isOpen: true,
          type: "success",
          title: "Operación Exitosa",
          message: "Los datos de servicios han sido guardados en Supabase."
        });
      }
    } catch (error: any) {
      console.error("Error saving service:", error);
      setAlertConfig({
        isOpen: true,
        type: "error",
        title: "Error al Guardar",
        message: error.message || "No se pudo guardar la información del servicio."
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de que deseas eliminar este servicio?")) return;

    try {
      if (hasDatabaseError) {
        setServices(services.filter(s => s.id !== id));
        setAlertConfig({
          isOpen: true,
          type: "success",
          title: "Acción Simulada",
          message: "El servicio fue eliminado localmente de la vista."
        });
      } else {
        const { error } = await supabase
          .from("services")
          .delete()
          .eq("id", id);

        if (error) throw error;
        fetchServices();
        setAlertConfig({
          isOpen: true,
          type: "success",
          title: "Eliminado",
          message: "El servicio ha sido eliminado permanentemente de la base de datos."
        });
      }
    } catch (error: any) {
      console.error("Error deleting service:", error);
      setAlertConfig({
        isOpen: true,
        type: "error",
        title: "Error de Eliminación",
        message: error.message || "No se pudo eliminar el servicio seleccionado."
      });
    }
  };

  const getIconComponent = (iconName: string) => {
    const IconComponent = iconMap[iconName] || Wrench;
    return <IconComponent className="w-5 h-5 text-primary" />;
  };

  return (
    <div className="px-12 pb-20 pt-10">
      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Servicios</h1>
          <p className="text-sm text-muted mt-1">Configura y administra los servicios profesionales que ofreces en tu web.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="px-5 py-2.5 rounded-full bg-foreground text-background font-semibold text-sm hover:bg-foreground/90 transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.1)] self-start md:self-auto"
        >
          <Plus size={16} />
          Agregar Servicio
        </button>
      </div>

      {/* Database Status Warning */}
      {hasDatabaseError && (
        <div className="mb-8 p-5 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-yellow-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-yellow-400">Modo de Demostración Local Activo</h3>
            <p className="text-xs text-muted leading-relaxed">
              La tabla <code className="px-1 py-0.5 bg-yellow-500/5 rounded font-mono text-[11px] text-yellow-300">services</code> no existe en Supabase.
              Estamos mostrando una lista local simulada. Para guardar cambios de forma permanente, crea la tabla ejecutando el script proporcionado en la guía de base de datos.
            </p>
            <Link 
              href="/SUPABASE_SCHEMA.md"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-400 hover:underline pt-1.5"
            >
              <Database className="w-3.5 h-3.5" /> Ver Script SQL en SUPABASE_SCHEMA.md
            </Link>
          </div>
        </div>
      )}

      {/* Main Table or Loading */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted">
          <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary" />
          <p className="text-sm">Cargando servicios...</p>
        </div>
      ) : services.length === 0 ? (
        <EmptyState
          icon={Wrench}
          title="No hay servicios creados"
          description="Aún no has registrado ningún servicio. Crea un servicio para cargarlo en el portal."
          actionLabel="Agregar mi primer servicio"
          onActionClick={openAddModal}
        />
      ) : (
        <div className="border border-border/60 rounded-xl bg-surface overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[60px_1fr_120px_100px_140px] gap-4 px-6 py-4 border-b border-border/60 bg-surface text-xs font-medium text-muted">
            <div>Icono</div>
            <div>Título y Descripción (ES / EN)</div>
            <div>Icono Lucide</div>
            <div>Estado</div>
            <div className="text-right pr-4">Acciones</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-zinc-800/60">
            {services.map((service) => (
              <div key={service.id} className="grid grid-cols-[60px_1fr_120px_100px_140px] items-center gap-4 px-6 py-4 hover:bg-surface/30 transition-colors">
                
                {/* Icon Container */}
                <div className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center">
                  {getIconComponent(service.icon)}
                </div>

                {/* Title and Descriptions */}
                <div className="truncate pr-4 flex flex-col gap-1">
                  <div className="text-[13px] font-semibold text-foreground/90 flex items-center gap-2 truncate">
                    <span>{service.title}</span>
                    {service.title_en && (
                      <span className="text-[10px] text-muted-foreground bg-muted/20 px-1.5 py-0.5 rounded font-mono">
                        EN: {service.title_en}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-muted leading-relaxed truncate max-w-2xl">
                    {service.description || "Sin descripción corta"}
                  </div>
                </div>

                {/* Icon Label */}
                <div className="text-[11px] font-mono text-muted">
                  {service.icon}
                </div>

                {/* Status Badge */}
                <div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${
                    service.status === "published"
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                  }`}>
                    {service.status === "published" ? "Publicado" : "Borrador"}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pr-4">
                  <button 
                    onClick={() => openEditModal(service)}
                    className="w-8 h-8 rounded-lg bg-surface border border-border/60 flex items-center justify-center text-muted hover:text-foreground hover:border-border transition-all cursor-pointer"
                    title="Editar servicio"
                  >
                    <Edit size={14} />
                  </button>
                  <button 
                    onClick={() => handleDelete(service.id)}
                    className="w-8 h-8 rounded-lg bg-surface border border-border/60 flex items-center justify-center text-muted hover:text-red-400 hover:border-red-950 transition-all cursor-pointer"
                    title="Eliminar servicio"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Slide-over / Modal Form */}
      <AnimatePresence>
        {isFormOpen && currentService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-2xl bg-surface border border-border/60 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-border/60 bg-surface flex items-center justify-between">
                <h3 className="text-base font-bold text-foreground">
                  {currentService.id ? "Editar Servicio" : "Agregar Nuevo Servicio"}
                </h3>
                <button 
                  onClick={() => setIsFormOpen(false)}
                  className="text-muted hover:text-foreground transition-colors p-1"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Title (ES) */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground">Título (Español) *</label>
                    <input
                      type="text"
                      required
                      value={currentService.title || ""}
                      onChange={(e) => setCurrentService({ ...currentService, title: e.target.value })}
                      placeholder="Ej: UX Research, Consultoría Web..."
                      className="h-[42px] rounded-lg bg-background border border-transparent px-4 text-foreground text-xs focus:outline-none focus:border-border transition-colors"
                    />
                  </div>

                  {/* Title (EN) */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground">Título (Inglés)</label>
                    <input
                      type="text"
                      value={currentService.title_en || ""}
                      onChange={(e) => setCurrentService({ ...currentService, title_en: e.target.value })}
                      placeholder="Ej: UX Research, Web Consulting..."
                      className="h-[42px] rounded-lg bg-background border border-transparent px-4 text-foreground text-xs focus:outline-none focus:border-border transition-colors"
                    />
                  </div>

                  {/* Description (ES) */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-xs font-bold text-foreground">Descripción (Español)</label>
                    <textarea
                      rows={3}
                      value={currentService.description || ""}
                      onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
                      placeholder="Breve descripción del servicio y su valor..."
                      className="p-4 rounded-lg bg-background border border-transparent text-foreground text-xs focus:outline-none focus:border-border transition-colors resize-none"
                    />
                  </div>

                  {/* Description (EN) */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-xs font-bold text-foreground">Descripción (Inglés)</label>
                    <textarea
                      rows={3}
                      value={currentService.description_en || ""}
                      onChange={(e) => setCurrentService({ ...currentService, description_en: e.target.value })}
                      placeholder="Short description of the service in english..."
                      className="p-4 rounded-lg bg-background border border-transparent text-foreground text-xs focus:outline-none focus:border-border transition-colors resize-none"
                    />
                  </div>

                  {/* Icon Selection */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground">Icono de Lucide</label>
                    <select
                      value={currentService.icon || "Wrench"}
                      onChange={(e) => setCurrentService({ ...currentService, icon: e.target.value })}
                      className="h-[42px] rounded-lg bg-background border border-transparent px-4 text-foreground text-xs focus:outline-none focus:border-border transition-colors"
                    >
                      <option value="Wrench">Wrench (Llave inglesa)</option>
                      <option value="Search">Search (Lupa)</option>
                      <option value="PenTool">PenTool (Pluma)</option>
                      <option value="Terminal">Terminal (Código)</option>
                      <option value="Rocket">Rocket (Cohete)</option>
                      <option value="Lightbulb">Lightbulb (Ampolleta)</option>
                      <option value="Zap">Zap (Rayo)</option>
                      <option value="LineChart">LineChart (Métricas)</option>
                      <option value="Send">Send (Enviar)</option>
                    </select>
                  </div>

                  {/* Status */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground">Estado</label>
                    <select
                      value={currentService.status || "published"}
                      onChange={(e) => setCurrentService({ ...currentService, status: e.target.value as "published" | "draft" })}
                      className="h-[42px] rounded-lg bg-background border border-transparent px-4 text-foreground text-xs focus:outline-none focus:border-border transition-colors"
                    >
                      <option value="published">Publicado</option>
                      <option value="draft">Borrador</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-border/40">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-5 py-2.5 rounded-full border border-border text-foreground text-xs font-semibold hover:bg-muted/10 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-6 py-2.5 rounded-full bg-foreground text-background text-xs font-bold hover:bg-foreground/90 transition-colors disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    Guardar Servicio
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Custom Alert/Success Modal */}
      <AnimatePresence>
        {alertConfig.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm bg-surface border border-border/60 rounded-2xl p-6 flex flex-col items-center text-center shadow-2xl"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                alertConfig.type === "success" 
                  ? "bg-green-500/10 text-green-500" 
                  : alertConfig.type === "warning"
                    ? "bg-yellow-500/10 text-yellow-500"
                    : "bg-red-500/10 text-red-500"
              }`}>
                {alertConfig.type === "success" ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <AlertTriangle className="w-6 h-6" />
                )}
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">{alertConfig.title}</h3>
              <p className="text-xs text-muted mb-6">{alertConfig.message}</p>
              <button
                onClick={() => setAlertConfig(prev => ({ ...prev, isOpen: false }))}
                className="w-full py-2.5 rounded-xl bg-foreground text-background font-semibold text-xs hover:bg-foreground/90 transition-colors"
              >
                Entendido
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
