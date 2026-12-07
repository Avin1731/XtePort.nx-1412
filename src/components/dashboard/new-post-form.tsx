"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ImageIcon, Link as LinkIcon, Loader2, Plus, Save, X } from "lucide-react";
import { toast } from "sonner";
import { createPost } from "@/actions/blog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

interface ProjectOption {
  id: string;
  title: string;
}

export default function NewPostForm({ projects }: { projects: ProjectOption[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [isPublished, setIsPublished] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMode, setUploadMode] = useState<"file" | "url">("file");
  const [urlInput, setUrlInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 4 * 1024 * 1024) {
      toast.error("Max file size 4MB");
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!);

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: "POST", body: formData }
      );
      const data = await res.json();

      if (data.secure_url) {
        setImages((prev) => [...prev, data.secure_url]);
        toast.success("Image added to gallery!");
      } else {
        throw new Error("Upload failed");
      }
    } catch (error) {
      toast.error("Error uploading image");
      console.error(error);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function handleAddUrl() {
    if (!urlInput.trim()) return;
    if (!urlInput.match(/^https?:\/\/.+\/.+$/)) {
      toast.error("Invalid URL format");
      return;
    }

    setImages((prev) => [...prev, urlInput]);
    setUrlInput("");
    toast.success("URL image added!");
  }

  function removeImage(indexToRemove: number) {
    setImages((prev) => prev.filter((_, index) => index !== indexToRemove));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const projectId = (formData.get("projectId") as string)?.trim() || null;
    const data = {
      title: formData.get("title") as string,
      excerpt: formData.get("excerpt") as string,
      content: formData.get("content") as string,
      images,
      tags: formData.get("tags") as string,
      projectId,
      isPublished,
    };

    try {
      await createPost(data);
      toast.success("Post created successfully!");
      router.push("/dashboard/blog");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create post";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold">New Post</h1>
        <p className="text-muted-foreground">Create a new article with an image gallery.</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label>Title</Label>
            <Input name="title" placeholder="e.g. How to use Server Actions" required />
          </div>

          <div className="space-y-3 rounded-xl border bg-muted/20 p-4">
            <div className="mb-2 flex items-center justify-between">
              <Label>Gallery ({images.length} images)</Label>

              <div className="flex gap-1 rounded-lg border bg-background p-1">
                <Button
                  type="button"
                  variant={uploadMode === "file" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setUploadMode("file")}
                  className="h-7 px-2 text-xs"
                >
                  <ImageIcon className="mr-1 h-3 w-3" /> Upload
                </Button>
                <Button
                  type="button"
                  variant={uploadMode === "url" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setUploadMode("url")}
                  className="h-7 px-2 text-xs"
                >
                  <LinkIcon className="mr-1 h-3 w-3" /> URL
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {images.map((url, index) => (
                <div
                  key={index}
                  className="group relative aspect-video overflow-hidden rounded-lg border bg-background"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt={`img-${index}`} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity hover:bg-red-600 group-hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                  {index === 0 && (
                    <span className="absolute bottom-1 left-1 rounded bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">
                      Cover
                    </span>
                  )}
                </div>
              ))}

              {uploadMode === "file" ? (
                <div
                  onClick={() => !isUploading && fileInputRef.current?.click()}
                  className={`flex aspect-video cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-background transition hover:border-primary/50 hover:bg-muted/50 ${
                    isUploading ? "cursor-not-allowed opacity-50" : ""
                  }`}
                >
                  {isUploading ? (
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  ) : (
                    <Plus className="mb-1 h-8 w-8 text-muted-foreground" />
                  )}
                  <span className="text-xs font-medium text-muted-foreground">
                    {isUploading ? "Uploading..." : "Upload Image"}
                  </span>
                </div>
              ) : (
                <div className="flex aspect-video flex-col items-center justify-center space-y-2 rounded-lg border-2 border-dashed border-muted-foreground/30 bg-background p-2">
                  <Input
                    placeholder="https://..."
                    className="h-8 text-xs"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddUrl();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    className="h-7 w-full text-xs"
                    onClick={handleAddUrl}
                  >
                    <Check className="mr-1 h-3 w-3" /> Add URL
                  </Button>
                </div>
              )}
            </div>

            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleImageUpload}
              disabled={isUploading}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Excerpt</Label>
              <Textarea name="excerpt" className="h-24" required />
            </div>
            <div className="space-y-3">
              <div className="space-y-2">
                <Label>Tags</Label>
                <Input name="tags" placeholder="Next.js, React" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="post-project">Related Project (Optional)</Label>
                <select
                  id="post-project"
                  name="projectId"
                  defaultValue=""
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
                >
                  <option value="">None</option>
                  {projects.map((proj) => (
                    <option key={proj.id} value={proj.id}>
                      {proj.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center space-x-2 rounded-lg border bg-muted/30 p-3">
                <Switch checked={isPublished} onCheckedChange={setIsPublished} />
                <Label>Publish Immediately?</Label>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Content (Markdown)</Label>
            <Textarea name="content" className="min-h-[400px] font-mono text-sm" required />
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}{" "}
            Save Post
          </Button>
        </div>
      </form>
    </div>
  );
}
