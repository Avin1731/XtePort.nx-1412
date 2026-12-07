"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, BookOpen, ExternalLink, FolderOpen } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { translateCertificateCategory } from "@/lib/i18n";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  issuedAt: Date;
  imageUrl: string | null;
  credentialUrl: string | null;
  project: { id: string; title: string } | null;
  post: { id: string; slug: string; title: string } | null;
}

const FILTER_TABS = ["All", "Lomba", "Sertifikasi", "Penghargaan"] as const;

function formatIssuedDate(date: Date) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export function CertificatesGallery({
  certificates,
  initialCategory = "All",
}: {
  certificates: CertificateItem[];
  initialCategory?: string;
}) {
  const { locale, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>(
    FILTER_TABS.includes(initialCategory as (typeof FILTER_TABS)[number])
      ? initialCategory
      : "All"
  );
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const visibleCertificates =
    selectedCategory === "All"
      ? certificates
      : certificates.filter((c) => c.category === selectedCategory);

  return (
    <section id="certificates" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight">
            {t.about.certificatesTitle}
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTER_TABS.map((tab) => (
            <Button
              key={tab}
              type="button"
              size="sm"
              variant={selectedCategory === tab ? "default" : "outline"}
              onClick={() => setSelectedCategory(tab)}
            >
              {tab === "All"
                ? locale === "id"
                  ? "Semua"
                  : "All"
                : translateCertificateCategory(tab, locale)}
            </Button>
          ))}
        </div>
      </div>

      {visibleCertificates.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-muted/20 p-8 text-center">
          <p className="text-muted-foreground">
            No certificates published for this category yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {visibleCertificates.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setActiveCert(cert)}
              className="group flex flex-col overflow-hidden rounded-xl border bg-card text-left shadow-sm transition hover:border-primary/40 hover:shadow-md"
            >
              {cert.imageUrl && (
                <div className="aspect-video w-full overflow-hidden border-b bg-muted/30">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary">{cert.category}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatIssuedDate(cert.issuedAt)}
                    </span>
                  </div>
                  <h3 className="font-semibold">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      <Dialog
        open={Boolean(activeCert)}
        onOpenChange={(open) => {
          if (!open) setActiveCert(null);
        }}
      >
        <DialogContent className="sm:max-w-xl">
          {activeCert && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{activeCert.category}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {formatIssuedDate(activeCert.issuedAt)}
                  </span>
                </div>
                <DialogTitle>{activeCert.title}</DialogTitle>
                <DialogDescription>{activeCert.issuer}</DialogDescription>
              </DialogHeader>

              {activeCert.imageUrl && (
                <div className="overflow-hidden rounded-lg border bg-muted/20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeCert.imageUrl}
                    alt={activeCert.title}
                    className="max-h-[420px] w-full object-contain"
                  />
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-2">
                {activeCert.credentialUrl && (
                  <Button asChild size="sm">
                    <Link
                      href={activeCert.credentialUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Verify Credential
                      <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                )}

                {activeCert.project && (
                  <Button asChild variant="outline" size="sm">
                    <Link
                      href={`/projects?q=${encodeURIComponent(
                        activeCert.project.title
                      )}`}
                    >
                      <FolderOpen className="mr-1.5 h-3.5 w-3.5" />
                      {activeCert.project.title}
                    </Link>
                  </Button>
                )}

                {activeCert.post && (
                  <Button asChild variant="secondary" size="sm">
                    <Link href={`/blog/${activeCert.post.slug}`}>
                      <BookOpen className="mr-1.5 h-3.5 w-3.5" />
                      Read Story
                    </Link>
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
