"use client";

import { useState, useTransition } from "react";
import { ArrowDown, ArrowUp, GripVertical, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteTech, deleteTechDomain, reorderTechStack } from "@/actions/tech";
import { TechLogo } from "@/components/tech/tech-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface TechGroupItem {
  id: string;
  name: string;
  category: string | null;
  iconName: string | null;
}

export interface TechDomainGroup {
  domain: string;
  items: TechGroupItem[];
}

type DragPayload =
  | { type: "domain"; domain: string }
  | { type: "item"; id: string; fromDomain: string };

export function TechDomainBoard({
  initialGroups,
}: {
  initialGroups: TechDomainGroup[];
}) {
  const [groups, setGroups] = useState<TechDomainGroup[]>(initialGroups);
  const [dragState, setDragState] = useState<DragPayload | null>(null);
  const [hoverDomain, setHoverDomain] = useState<string | null>(null);
  const [hoverItemId, setHoverItemId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const persistOrder = (nextGroups: TechDomainGroup[]) => {
    setGroups(nextGroups);
    startTransition(async () => {
      try {
        await reorderTechStack(
          nextGroups.map((g) => ({
            domain: g.domain,
            itemIds: g.items.map((item) => item.id),
          }))
        );
        toast.success("Tech stack order saved");
      } catch {
        toast.error("Failed to save order");
      }
    });
  };

  const moveDomain = (domainIndex: number, direction: -1 | 1) => {
    const targetIndex = domainIndex + direction;
    if (targetIndex < 0 || targetIndex >= groups.length) return;
    const next = [...groups];
    const [moved] = next.splice(domainIndex, 1);
    next.splice(targetIndex, 0, moved);
    persistOrder(next);
  };

  const moveItem = (
    domainIndex: number,
    itemIndex: number,
    direction: -1 | 1
  ) => {
    const currentGroup = groups[domainIndex];
    const targetIndex = itemIndex + direction;
    if (targetIndex < 0 || targetIndex >= currentGroup.items.length) return;

    const nextItems = [...currentGroup.items];
    const [moved] = nextItems.splice(itemIndex, 1);
    nextItems.splice(targetIndex, 0, moved);

    const next = groups.map((g, idx) =>
      idx === domainIndex ? { ...g, items: nextItems } : g
    );
    persistOrder(next);
  };

  const handleDropOnDomain = (targetDomain: string) => {
    if (!dragState) return;

    if (dragState.type === "domain") {
      if (dragState.domain === targetDomain) return;
      const fromIdx = groups.findIndex((g) => g.domain === dragState.domain);
      const toIdx = groups.findIndex((g) => g.domain === targetDomain);
      if (fromIdx === -1 || toIdx === -1) return;

      const next = [...groups];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      persistOrder(next);
    } else if (dragState.type === "item") {
      if (dragState.fromDomain === targetDomain) return;
      const fromGroup = groups.find((g) => g.domain === dragState.fromDomain);
      const movingItem = fromGroup?.items.find((i) => i.id === dragState.id);
      if (!movingItem) return;

      const next = groups.map((g) => {
        if (g.domain === dragState.fromDomain) {
          return {
            ...g,
            items: g.items.filter((i) => i.id !== dragState.id),
          };
        }
        if (g.domain === targetDomain) {
          return {
            ...g,
            items: [...g.items, { ...movingItem, category: targetDomain }],
          };
        }
        return g;
      });

      persistOrder(next);
    }

    setDragState(null);
    setHoverDomain(null);
    setHoverItemId(null);
  };

  const handleDropOnItem = (targetId: string, targetDomain: string) => {
    if (!dragState || dragState.type !== "item") return;
    if (dragState.id === targetId) return;

    const fromGroup = groups.find((g) => g.domain === dragState.fromDomain);
    const movingItem = fromGroup?.items.find((i) => i.id === dragState.id);
    if (!movingItem) return;

    const next = groups.map((g) => {
      if (
        g.domain === dragState.fromDomain &&
        g.domain === targetDomain
      ) {
        const without = g.items.filter((i) => i.id !== dragState.id);
        const targetIdx = without.findIndex((i) => i.id === targetId);
        if (targetIdx === -1) return g;
        without.splice(targetIdx, 0, movingItem);
        return { ...g, items: without };
      }

      if (g.domain === dragState.fromDomain) {
        return {
          ...g,
          items: g.items.filter((i) => i.id !== dragState.id),
        };
      }

      if (g.domain === targetDomain) {
        const without = g.items.filter((i) => i.id !== dragState.id);
        const targetIdx = without.findIndex((i) => i.id === targetId);
        const insertIdx = targetIdx === -1 ? without.length : targetIdx;
        without.splice(insertIdx, 0, {
          ...movingItem,
          category: targetDomain,
        });
        return { ...g, items: without };
      }

      return g;
    });

    persistOrder(next);
    setDragState(null);
    setHoverDomain(null);
    setHoverItemId(null);
  };

  const handleDeleteItem = (id: string, name: string) => {
    startTransition(async () => {
      try {
        await deleteTech(id);
        toast.success(`Deleted ${name}`);
      } catch {
        toast.error(`Failed to delete ${name}`);
      }
    });
  };

  const handleDeleteDomain = (group: TechDomainGroup) => {
    if (group.items.length > 0) {
      const confirmed = window.confirm(
        `Delete domain "${group.domain}" and all ${group.items.length} tech item(s) inside it?`
      );
      if (!confirmed) return;
    }

    startTransition(async () => {
      try {
        await deleteTechDomain(group.domain);
        toast.success(`Deleted domain ${group.domain}`);
      } catch {
        toast.error(`Failed to delete domain ${group.domain}`);
      }
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Drag domains or tech items to reorder (or use arrows).</span>
        {isPending && <span className="font-medium text-primary">Saving...</span>}
      </div>

      {groups.map((group, domainIdx) => (
        <section
          key={group.domain}
          draggable
          onDragStart={(e) => {
            e.stopPropagation();
            setDragState({ type: "domain", domain: group.domain });
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setHoverDomain(group.domain);
          }}
          onDragLeave={() => {
            if (hoverDomain === group.domain) setHoverDomain(null);
          }}
          onDrop={(e) => {
            e.preventDefault();
            handleDropOnDomain(group.domain);
          }}
          onDragEnd={() => {
            setDragState(null);
            setHoverDomain(null);
            setHoverItemId(null);
          }}
          className={cn(
            "space-y-3 rounded-xl border border-border/90 bg-card p-4 shadow-xs transition-colors",
            hoverDomain === group.domain && "border-primary/60 bg-primary/[0.03]"
          )}
        >
          <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <GripVertical
                aria-hidden="true"
                className="h-4 w-4 shrink-0 cursor-grab text-muted-foreground"
              />
              <h3 className="truncate text-sm font-semibold text-foreground">
                {group.domain}
              </h3>
              <span className="text-xs tabular-nums text-muted-foreground">
                ({group.items.length})
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={domainIdx === 0 || isPending}
                onClick={() => moveDomain(domainIdx, -1)}
                aria-label={`Move ${group.domain} up`}
                title="Move domain up"
                className="h-8 w-8 text-muted-foreground"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={domainIdx === groups.length - 1 || isPending}
                onClick={() => moveDomain(domainIdx, 1)}
                aria-label={`Move ${group.domain} down`}
                title="Move domain down"
                className="h-8 w-8 text-muted-foreground"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={isPending}
                onClick={() => handleDeleteDomain(group)}
                aria-label={`Delete domain ${group.domain}`}
                title={
                  group.items.length > 0
                    ? `Delete ${group.domain} and its items`
                    : `Delete empty domain ${group.domain}`
                }
                className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {group.items.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border/80 bg-muted/20 px-4 py-5 text-center text-xs text-muted-foreground">
              Empty domain. Drag a tech item here or add one from the form.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {group.items.map((item, itemIdx) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation();
                    setDragState({
                      type: "item",
                      id: item.id,
                      fromDomain: group.domain,
                    });
                  }}
                  onDragOver={(e) => {
                    if (dragState?.type === "item") {
                      e.preventDefault();
                      e.stopPropagation();
                      setHoverItemId(item.id);
                    }
                  }}
                  onDrop={(e) => {
                    if (dragState?.type === "item") {
                      e.preventDefault();
                      e.stopPropagation();
                      handleDropOnItem(item.id, group.domain);
                    }
                  }}
                  onDragEnd={() => {
                    setDragState(null);
                    setHoverDomain(null);
                    setHoverItemId(null);
                  }}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-background px-3 py-2 transition-colors",
                    hoverItemId === item.id && "border-primary bg-primary/[0.04]"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <GripVertical
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 cursor-grab text-muted-foreground/70"
                    />
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border/70 bg-muted/40">
                      <TechLogo name={item.name} iconName={item.iconName} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.name}
                      </p>
                      {item.iconName && (
                        <p className="truncate text-[11px] text-muted-foreground">
                          {item.iconName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={itemIdx === 0 || isPending}
                      onClick={() => moveItem(domainIdx, itemIdx, -1)}
                      aria-label={`Move ${item.name} up`}
                      title="Move up"
                      className="h-7 w-7 text-muted-foreground"
                    >
                      <ArrowUp className="h-3 w-3" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={itemIdx === group.items.length - 1 || isPending}
                      onClick={() => moveItem(domainIdx, itemIdx, 1)}
                      aria-label={`Move ${item.name} down`}
                      title="Move down"
                      className="h-7 w-7 text-muted-foreground"
                    >
                      <ArrowDown className="h-3 w-3" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={isPending}
                      onClick={() => handleDeleteItem(item.id, item.name)}
                      aria-label={`Delete ${item.name}`}
                      title={`Delete ${item.name}`}
                      className="h-7 w-7 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
