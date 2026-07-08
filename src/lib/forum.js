import { supabase } from "../supabaseClient";

function normalizeText(value) {
  return (value ?? "").toString().trim();
}

// Derive a topic title from the comment: first ~60 chars, truncated at the
// nearest word boundary, with an ellipsis when the comment was cut off.
function deriveTitle(comment) {
  const text = normalizeText(comment);
  if (text.length <= 60) return text;

  let truncated = text.slice(0, 60);
  const lastSpace = truncated.lastIndexOf(" ");
  if (lastSpace > 0) {
    truncated = truncated.slice(0, lastSpace);
  }
  return `${truncated.trimEnd()}...`;
}

async function upsertProfile({ name, email, place, designation }) {
  const cleanName = normalizeText(name);
  const cleanEmail = normalizeText(email).toLowerCase();
  const cleanPlace = normalizeText(place);
  const cleanDesignation = normalizeText(designation);

  if (!cleanEmail) {
    throw new Error("An email address is required.");
  }

  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      {
        name: cleanName,
        email: cleanEmail,
        place: cleanPlace,
        designation: cleanDesignation,
      },
      { onConflict: "email" }
    )
    .select("id, name, email, place, designation")
    .single();

  if (error) {
    throw new Error(error.message ?? "Failed to save your profile details.");
  }

  return data;
}

export async function submitTopic({ name, designation, comment, email }) {
  const cleanContent = normalizeText(comment);

  if (!cleanContent) {
    throw new Error("Please add your comment.");
  }

  const cleanTitle = deriveTitle(cleanContent);

  const profile = await upsertProfile({ name, email, designation });

  const { data: topic, error: topicError } = await supabase
    .from("topics")
    .insert({
      title: cleanTitle,
      author_id: profile.id,
    })
    .select("id, title, category, created_at, author_id")
    .single();

  if (topicError) {
    throw new Error(topicError.message ?? "Failed to create the discussion.");
  }

  const { error: postError } = await supabase.from("posts").insert({
    topic_id: topic.id,
    author_id: profile.id,
    content: cleanContent,
  });

  if (postError) {
    throw new Error(postError.message ?? "The discussion was created, but the opening post failed.");
  }

  return topic;
}

export async function submitReply({ topicId, content, name, email, place, designation }) {
  const cleanTopicId = normalizeText(topicId);
  const cleanContent = normalizeText(content);

  if (!cleanTopicId) {
    throw new Error("A topic ID is required.");
  }

  if (!cleanContent) {
    throw new Error("Please add your reply before submitting.");
  }

  const profile = await upsertProfile({ name, email, place, designation });

  const { data, error } = await supabase
    .from("posts")
    .insert({
      topic_id: cleanTopicId,
      author_id: profile.id,
      content: cleanContent,
    })
    .select("id, topic_id, author_id, content, created_at")
    .single();

  if (error) {
    throw new Error(error.message ?? "Failed to post your reply.");
  }

  return data;
}

export async function getTopics() {
  const { data: topics, error } = await supabase
    .from("topics")
    .select("id, title, category, created_at, author_id")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message ?? "Failed to load topics. Please refresh the page.");
  }

  const authorIds = [...new Set((topics ?? []).map((topic) => topic.author_id).filter(Boolean))];
  const { data: profiles = [] } = authorIds.length
    ? await supabase.from("profiles").select("id, name, place, designation").in("id", authorIds)
    : { data: [] };

  const profileMap = Object.fromEntries((profiles ?? []).map((profile) => [profile.id, profile]));

  // Pull every post's content + timestamp so we can derive, per topic, the
  // opening post (earliest by created_at) as the list body and count the rest
  // as replies. Body stays in posts.content — no schema change.
  const { data: posts = [] } = await supabase.from("posts").select("topic_id, content, created_at");
  const postsByTopic = (posts ?? []).reduce((acc, post) => {
    (acc[post.topic_id] ??= []).push(post);
    return acc;
  }, {});

  return (topics ?? []).map((topic) => {
    const authorProfile = profileMap[topic.author_id] ?? {};
    const topicPosts = (postsByTopic[topic.id] ?? [])
      .slice()
      .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    const openingPost = topicPosts[0];
    return {
      id: topic.id,
      title: topic.title,
      category: topic.category,
      created_at: topic.created_at,
      authorId: topic.author_id,
      authorName: authorProfile.name ?? "Anonymous",
      authorPlace: authorProfile.place ?? "",
      authorDesignation: authorProfile.designation ?? "",
      body: openingPost?.content || topic.title,
      replyCount: Math.max(topicPosts.length - 1, 0),
    };
  });
}

export async function getTopicWithPosts(topicId) {
  if (!topicId) throw new Error("A topic ID is required.");

  const { data: topic, error: topicError } = await supabase
    .from("topics")
    .select("id, title, category, created_at, author_id")
    .eq("id", topicId)
    .single();

  if (topicError) {
    throw new Error(topicError.message ?? "Topic not found.");
  }

  const { data: profileData } = await supabase
    .from("profiles")
    .select("id, name, place, designation")
    .eq("id", topic.author_id)
    .single();

  const { data: posts = [], error: postsError } = await supabase
    .from("posts")
    .select("id, content, created_at, author_id")
    .eq("topic_id", topicId)
    .order("created_at", { ascending: true });

  if (postsError) {
    throw new Error(postsError.message ?? "Failed to load replies for this topic.");
  }

  const authorIds = [...new Set((posts ?? []).map((post) => post.author_id).filter(Boolean))];
  const { data: postProfiles = [] } = authorIds.length
    ? await supabase.from("profiles").select("id, name, place, designation").in("id", authorIds)
    : { data: [] };

  const postProfileMap = Object.fromEntries((postProfiles ?? []).map((profile) => [profile.id, profile]));

  return {
    id: topic.id,
    title: topic.title,
    category: topic.category,
    created_at: topic.created_at,
    authorId: topic.author_id,
    authorName: profileData?.name ?? "Anonymous",
    authorPlace: profileData?.place ?? "",
    authorDesignation: profileData?.designation ?? "",
    posts: (posts ?? []).map((post) => {
      const authorProfile = postProfileMap[post.author_id] ?? {};
      return {
        id: post.id,
        content: post.content,
        created_at: post.created_at,
        authorId: post.author_id,
        authorName: authorProfile.name ?? "Anonymous",
        authorPlace: authorProfile.place ?? "",
        authorDesignation: authorProfile.designation ?? "",
      };
    }),
  };
}

export const createTopic = submitTopic;
export const createReply = submitReply;
