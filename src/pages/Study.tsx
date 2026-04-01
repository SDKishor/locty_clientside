import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { studyTopics } from "@/data/study-content";
import { domains } from "@/data/questions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Bookmark, BookmarkCheck, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function Study() {
  const [search, setSearch] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());

  const filteredTopics = studyTopics.filter((t) => {
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.tags.some((tag) => tag.includes(search.toLowerCase()));
    const matchDomain = !selectedDomain || t.domain === selectedDomain;
    return matchSearch && matchDomain;
  });

  const active = studyTopics.find((t) => t.id === activeTopic);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (active) {
    return (
      <AppLayout>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <Button variant="ghost" size="sm" onClick={() => setActiveTopic(null)} className="text-muted-foreground">
            <ChevronLeft className="h-4 w-4 mr-1" /> Back to topics
          </Button>
          <div className="glass rounded-xl p-6 sm:p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <Badge variant="outline" className="text-[10px] mb-2">
                  {domains.find((d) => d.id === active.domain)?.name}
                </Badge>
                <h2 className="text-xl font-bold text-foreground">{active.title}</h2>
              </div>
              <button onClick={() => toggleBookmark(active.id)} className="p-2">
                {bookmarks.has(active.id) ? (
                  <BookmarkCheck className="h-5 w-5 text-primary" />
                ) : (
                  <Bookmark className="h-5 w-5 text-muted-foreground" />
                )}
              </button>
            </div>
            <div className="prose prose-invert prose-sm max-w-none">
              {active.content.split("\n").map((line, i) => {
                if (line.startsWith("## ")) return <h2 key={i} className="text-lg font-bold text-foreground mt-6 mb-3">{line.replace("## ", "")}</h2>;
                if (line.startsWith("### ")) return <h3 key={i} className="text-base font-semibold text-foreground mt-4 mb-2">{line.replace("### ", "")}</h3>;
                if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="font-semibold text-foreground">{line.replace(/\*\*/g, "")}</p>;
                if (line.startsWith("- ")) return <li key={i} className="text-sm text-muted-foreground ml-4">{line.replace("- ", "")}</li>;
                if (line.startsWith("|")) return <p key={i} className="text-xs font-mono text-muted-foreground">{line}</p>;
                if (line.trim() === "") return <br key={i} />;
                return <p key={i} className="text-sm text-muted-foreground leading-relaxed">{line.replace(/\*\*(.*?)\*\*/g, "$1")}</p>;
              })}
            </div>
            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-border">
              {active.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-[10px]">{tag}</Badge>
              ))}
            </div>
          </div>
        </motion.div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-foreground mb-1">Study Materials</h2>
          <p className="text-sm text-muted-foreground">CompTIA Security+ SY0-701 study notes by domain</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search topics, tags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-secondary/50 border-border"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Badge
              variant={!selectedDomain ? "default" : "outline"}
              className="cursor-pointer text-xs py-1.5 px-3"
              onClick={() => setSelectedDomain(null)}
            >
              All
            </Badge>
            {domains.map((d) => (
              <Badge
                key={d.id}
                variant={selectedDomain === d.id ? "default" : "outline"}
                className="cursor-pointer text-xs py-1.5 px-3"
                onClick={() => setSelectedDomain(d.id)}
              >
                {d.name.split(",")[0].split("&")[0].trim()}
              </Badge>
            ))}
          </div>
        </div>

        {/* Topics */}
        <div className="grid sm:grid-cols-2 gap-3">
          <AnimatePresence>
            {filteredTopics.map((topic) => (
              <motion.button
                key={topic.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setActiveTopic(topic.id)}
                className="glass rounded-xl p-5 text-left hover:border-primary/30 transition-all group"
              >
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="text-[10px]">
                    {domains.find((d) => d.id === topic.domain)?.name.split(",")[0].split("&")[0].trim()}
                  </Badge>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleBookmark(topic.id); }}
                    className="p-1"
                  >
                    {bookmarks.has(topic.id) ? (
                      <BookmarkCheck className="h-4 w-4 text-primary" />
                    ) : (
                      <Bookmark className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </button>
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{topic.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{topic.summary}</p>
                <div className="flex gap-1.5 mt-3">
                  {topic.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded">{tag}</span>
                  ))}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
}
