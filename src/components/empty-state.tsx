import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export function EmptyState({ icon: Icon, title, description, actionLabel, actionHref, onActionClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-in fade-in duration-300">
      <div className="w-16 h-16 rounded-2xl bg-surface border border-border/60 flex items-center justify-center mb-6 shadow-sm">
        <Icon className="w-8 h-8 text-muted-foreground/80" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted max-w-sm mb-8 leading-relaxed">{description}</p>
      
      {actionLabel && (
        <>
          {actionHref ? (
            <Link 
              href={actionHref} 
              className="px-6 py-2.5 bg-foreground text-background hover:bg-foreground/90 rounded-full font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              {actionLabel}
            </Link>
          ) : onActionClick ? (
            <button 
              onClick={onActionClick}
              className="px-6 py-2.5 bg-foreground text-background hover:bg-foreground/90 rounded-full font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              {actionLabel}
            </button>
          ) : null}
        </>
      )}
    </div>
  );
}
