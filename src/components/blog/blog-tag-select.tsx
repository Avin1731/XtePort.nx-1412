"use client";

import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ALL_VALUE = "__all__";

interface BlogTagSelectProps {
  tags: string[];
  currentTag?: string;
  currentQuery?: string;
  allLabel: string;
  ariaLabel: string;
}

export function BlogTagSelect({
  tags,
  currentTag,
  currentQuery,
  allLabel,
  ariaLabel,
}: BlogTagSelectProps) {
  const router = useRouter();

  const selectedValue =
    currentTag && tags.some((t) => t.toLowerCase() === currentTag.toLowerCase())
      ? tags.find((t) => t.toLowerCase() === currentTag.toLowerCase())!
      : ALL_VALUE;

  const handleChange = (value: string) => {
    const params = new URLSearchParams();
    if (value !== ALL_VALUE) {
      params.set("tag", value);
    }
    if (currentQuery) {
      params.set("q", currentQuery);
    }
    const qs = params.toString();
    router.push(qs ? `/blog?${qs}` : "/blog");
  };

  return (
    <Select value={selectedValue} onValueChange={handleChange}>
      <SelectTrigger
        aria-label={ariaLabel}
        className="h-11 w-full bg-card md:w-52"
      >
        <SelectValue placeholder={allLabel} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_VALUE}>{allLabel}</SelectItem>
        {tags.map((tag) => (
          <SelectItem key={tag} value={tag}>
            {tag}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
