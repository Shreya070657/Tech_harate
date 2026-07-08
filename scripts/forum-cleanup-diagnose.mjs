import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const env = Object.fromEntries(
  readFileSync(join(root, ".env"), "utf8")
    .split("\n")
    .filter((line) => line && line.includes("="))
    .map((line) => {
      const i = line.indexOf("=");
      return [line.slice(0, i), line.slice(i + 1)];
    })
);

const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY);

const { data: topics } = await supabase
  .from("topics")
  .select("id, title")
  .like("title", "QA test topic - delete me%");

const topicIds = (topics ?? []).map((t) => t.id);
console.log("QA topics before:", topics?.length ?? 0);

if (topicIds.length) {
  const postsDelete = await supabase.from("posts").delete().in("topic_id", topicIds).select("id");
  console.log("posts delete error:", postsDelete.error?.message ?? "none");
  console.log("posts rows deleted:", postsDelete.data?.length ?? 0);

  const topicsDelete = await supabase.from("topics").delete().in("id", topicIds).select("id");
  console.log("topics delete error:", topicsDelete.error?.message ?? "none");
  console.log("topics rows deleted:", topicsDelete.data?.length ?? 0);
}

const { data: profiles } = await supabase
  .from("profiles")
  .select("id, email")
  .ilike("email", "qa-test-%@example.com");

const profileIds = (profiles ?? []).map((p) => p.id);
console.log("QA profiles before:", profiles?.length ?? 0);

if (profileIds.length) {
  const profilesDelete = await supabase.from("profiles").delete().in("id", profileIds).select("id");
  console.log("profiles delete error:", profilesDelete.error?.message ?? "none");
  console.log("profiles rows deleted:", profilesDelete.data?.length ?? 0);
}

const { data: leftTopics } = await supabase
  .from("topics")
  .select("id, title")
  .like("title", "QA test topic - delete me%");

const { data: leftProfiles } = await supabase
  .from("profiles")
  .select("id, email")
  .ilike("email", "qa-test-%@example.com");

console.log("QA topics after:", leftTopics?.length ?? 0);
console.log("QA profiles after:", leftProfiles?.length ?? 0);
