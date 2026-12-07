"use client";

import { useRef, useState } from "react";
import { createCertificateAction } from "@/actions/certificates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { CERTIFICATE_CATEGORIES } from "@/lib/portfolio-validation";

interface OptionItem {
  id: string;
  title: string;
}

export function CertificateForm({
  projects,
  posts,
}: {
  projects: OptionItem[];
  posts: OptionItem[];
}) {
  const ref = useRef<HTMLFormElement>(null);
  const [isFeatured, setIsFeatured] = useState(false);

  return (
    <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">Add Certificate / Award</h3>
      <form
        ref={ref}
        action={async (formData) => {
          await createCertificateAction(formData);
          ref.current?.reset();
          setIsFeatured(false);
        }}
        className="space-y-4"
      >
        <input
          type="hidden"
          name="isFeatured"
          value={isFeatured ? "true" : "false"}
        />

        <div className="grid gap-2">
          <Label htmlFor="cert-title">Title</Label>
          <Input
            id="cert-title"
            name="title"
            required
            placeholder="e.g. Juara 1 Hackathon AI"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="cert-issuer">Issuer / Organizer</Label>
            <Input
              id="cert-issuer"
              name="issuer"
              required
              placeholder="e.g. Google / Dicoding"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="cert-category">Category</Label>
            <select
              id="cert-category"
              name="category"
              defaultValue="Sertifikasi"
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
            >
              {CERTIFICATE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="cert-issuedAt">Issued Date</Label>
            <Input id="cert-issuedAt" name="issuedAt" type="date" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="cert-credential">Credential URL</Label>
            <Input
              id="cert-credential"
              name="credentialUrl"
              placeholder="https://..."
            />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="cert-image">Certificate Image URL</Label>
          <Input
            id="cert-image"
            name="imageUrl"
            placeholder="https://res.cloudinary.com/..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="cert-project">Related Project (Optional)</Label>
            <select
              id="cert-project"
              name="projectId"
              defaultValue=""
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
            >
              <option value="">None</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="cert-post">Related Blog Post (Optional)</Label>
            <select
              id="cert-post"
              name="postId"
              defaultValue=""
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
            >
              <option value="">None</option>
              {posts.map((post) => (
                <option key={post.id} value={post.id}>
                  {post.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-lg border bg-muted/30 p-3">
          <div className="flex items-center gap-2">
            <Switch
              id="cert-featured"
              checked={isFeatured}
              onCheckedChange={setIsFeatured}
            />
            <Label htmlFor="cert-featured">Highlight on Home (/)</Label>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="cert-order" className="text-xs">
              Order
            </Label>
            <Input
              id="cert-order"
              name="featuredOrder"
              type="number"
              min={1}
              className="h-8 w-20"
              placeholder="1"
            />
          </div>
        </div>

        <Button type="submit" className="w-full">
          Save Certificate
        </Button>
      </form>
    </div>
  );
}
