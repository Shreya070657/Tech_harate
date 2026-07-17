
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Plus, X } from "lucide-react";
import { getTopicWithPosts, getTopics, submitReply, submitTopic } from "../../lib/forum";
import { loadForumIdentity, persistForumIdentity } from "../../lib/forumIdentity";
import Navbar from "./Navbar";

const ANIM_STYLE = `
  @keyframes dp-fade-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0);    }
  }
  .dp-row { opacity: 0; }
  .dp-row.dp-animate { animation: dp-fade-up 420ms ease-out forwards; }
  @media (prefers-reduced-motion: reduce) {
    .dp-row.dp-animate { animation: none !important; opacity: 1 !important; transform: none !important; }
  }
`;

const AVATAR_COLORS = ["#c49a20", "#c94f0c", "#1a2a4a"];
const INITIAL_IDENTITY = { name: "", email: "", place: "", designation: "" };

function getInitials(name) {
  return (name || "AN").split(/\s+/).filter(Boolean).slice(0, 2)
    .map((p) => p[0]?.toUpperCase()).join("") || "AN";
}

function getAvatarColor(seed) {
  const v = (seed || "anonymous").split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  return AVATAR_COLORS[v % AVATAR_COLORS.length];
}

function formatTimeAgo(value) {
  if (!value) return "just now";
  const m = Math.floor((Date.now() - new Date(value).getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return `${Math.floor(d / 7)}w ago`;
}

function Avatar({ name, seed, size = 36 }) {
  return (
    <div style={{
      width: `${size}px`, height: `${size}px`, borderRadius: "50%",
      backgroundColor: getAvatarColor(seed || name),
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, color: "#fff",
      fontSize: size <= 32 ? "11px" : "12px", fontWeight: 600,
      fontFamily: "'Inter', sans-serif", letterSpacing: "0.03em",
    }}>
      {getInitials(name)}
    </div>
  );
}

function CategoryBadge({ category }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "4px 10px", borderRadius: "999px",
      backgroundColor: "#FAF3EC", border: "1px solid #e5e2d8",
      color: "#c94f0c", fontSize: "12px",
      fontFamily: "'Inter', sans-serif", fontWeight: 500,
    }}>
      {category}
    </span>
  );
}

const overlayStyle = {
  position: "fixed", inset: 0, backgroundColor: "rgba(10,16,32,0.6)",
  display: "flex", alignItems: "center", justifyContent: "center",
  padding: "20px", zIndex: 2000,
};

const inputStyle = {
  border: "1px solid #e1d9ce", borderRadius: "10px",
  padding: "10px 12px", fontSize: "14px", fontFamily: "'Inter', sans-serif",
};

const linkBtnStyle = {
  border: "none", background: "transparent", color: "#c94f0c",
  cursor: "pointer", fontSize: "12px",
  fontFamily: "'Inter', sans-serif", padding: 0, textDecoration: "underline",
};

export default function DiscussionsPage() {
  const listRef = useRef(null);
  const [topics, setTopics] = useState([]);
  const [loadingTopics, setLoadingTopics] = useState(true);
  const [pageError, setPageError] = useState("");
  const [isNewTopicModalOpen, setIsNewTopicModalOpen] = useState(false);
  const [isTopicDetailOpen, setIsTopicDetailOpen] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState(null);
  const [topicDetails, setTopicDetails] = useState({});
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [identityData, setIdentityData] = useState(INITIAL_IDENTITY);
  const [storedIdentity, setStoredIdentity] = useState(null);
  const [showIdentityForm, setShowIdentityForm] = useState(false);
  const [replyContent, setReplyContent] = useState("");

  const activeTopicDetails = activeTopicId ? topicDetails[activeTopicId] : null;

  const loadTopics = async () => {
    setLoadingTopics(true); setPageError("");
    try { const data = await getTopics(); setTopics(data); }
    catch (e) { setPageError(e.message || "Unable to load discussions right now."); }
    finally { setLoadingTopics(false); }
  };

  const loadTopicDetails = async (id) => {
    setDetailsLoading(true);
    try { const data = await getTopicWithPosts(id); setTopicDetails((p) => ({ ...p, [id]: data })); }
    catch (e) { setTopicDetails((p) => ({ ...p, [id]: { error: e.message || "Unable to load replies." } })); }
    finally { setDetailsLoading(false); }
  };

  useEffect(() => {
    loadTopics();
    const identity = loadForumIdentity();
    if (!identity) return;
    setStoredIdentity(identity);
    setIdentityData(identity);
  }, []);

  useEffect(() => {
    const container = listRef.current;
    if (!container) return;
    const rows = container.querySelectorAll(".dp-row");
    const obs = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) return;
      obs.disconnect();
      rows.forEach((row, i) => { row.style.animationDelay = `${i * 70}ms`; row.classList.add("dp-animate"); });
    }, { threshold: 0.05 });
    if (rows.length) obs.observe(container);
    return () => obs.disconnect();
  }, [topics.length]);

  useEffect(() => {
    if (!isNewTopicModalOpen && !isTopicDetailOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") { if (isTopicDetailOpen) closeTopicDetail(); else closeNewTopicModal(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isNewTopicModalOpen, isTopicDetailOpen]);

  const openNewTopicModal = () => {
    setNewComment(""); setShowIdentityForm(!storedIdentity);
    setIdentityData(storedIdentity ?? INITIAL_IDENTITY); setFormError(""); setIsNewTopicModalOpen(true);
  };
  const closeNewTopicModal = () => {
    setIsNewTopicModalOpen(false); setNewComment("");
    setShowIdentityForm(false); setFormError(""); setIsSubmitting(false);
  };
  const openTopicDetail = (id) => {
    const identity = loadForumIdentity();
    if (identity) {
      setStoredIdentity(identity);
      setIdentityData(identity);
    }
    setActiveTopicId(id); setReplyContent(""); setFormError("");
    setShowIdentityForm(!identity); setIdentityData(identity ?? INITIAL_IDENTITY);
    setIsTopicDetailOpen(true); loadTopicDetails(id);
  };
  const closeTopicDetail = () => {
    setIsTopicDetailOpen(false); setActiveTopicId(null); setReplyContent("");
    setFormError(""); setIsSubmitting(false); setShowIdentityForm(false);
  };

  const handleNewTopicSubmit = async (e) => {
    e.preventDefault();
    const comment = newComment.trim();
    if (!comment) { setFormError("Please enter your comment before submitting."); return; }
    const identity = showIdentityForm || !storedIdentity
      ? { name: identityData.name.trim(), email: identityData.email.trim(), place: identityData.place.trim(), designation: identityData.designation.trim() }
      : storedIdentity;
    if (!identity.email) { setFormError("An email address is required."); return; }
    setIsSubmitting(true); setFormError("");
    try {
      await submitTopic({ name: identity.name, designation: identity.designation, comment, email: identity.email });
      persistForumIdentity(identity);
      setStoredIdentity(identity);
      await loadTopics(); closeNewTopicModal();
    } catch (err) { setFormError(err.message || "Something went wrong while saving your post."); }
    finally { setIsSubmitting(false); }
  };

  const handleTopicReplySubmit = async (e) => {
    e.preventDefault();
    if (!activeTopicId) return;
    const content = replyContent.trim();
    if (!content) { setFormError("Please enter your reply before submitting."); return; }
    const identity = showIdentityForm || !storedIdentity
      ? { name: identityData.name.trim(), email: identityData.email.trim(), place: identityData.place.trim(), designation: identityData.designation.trim() }
      : storedIdentity;
    if (!identity.email) { setFormError("An email address is required."); return; }
    setIsSubmitting(true); setFormError("");
    const optimistic = {
      id: `temp-${Date.now()}`, content, created_at: new Date().toISOString(),
      authorName: identity.name || "You", authorPlace: identity.place || "", authorDesignation: identity.designation || "",
    };
    setTopicDetails((prev) => {
      const cur = prev[activeTopicId];
      if (!cur || cur.error) return prev;
      return { ...prev, [activeTopicId]: { ...cur, posts: [...(cur.posts || []), optimistic] } };
    });
    setTopics((prev) => prev.map((t) => t.id === activeTopicId ? { ...t, replyCount: (t.replyCount ?? 0) + 1 } : t));
    setReplyContent("");
    try {
      const saved = await submitReply({ topicId: activeTopicId, content, ...identity });
      persistForumIdentity(identity);
      setStoredIdentity(identity);
      setShowIdentityForm(false);
      setIdentityData(identity);
      setTopicDetails((prev) => {
        const cur = prev[activeTopicId];
        if (!cur || cur.error) return prev;
        return { ...prev, [activeTopicId]: { ...cur, posts: (cur.posts || []).map((p) => p.id === optimistic.id ? { ...p, id: saved.id, created_at: saved.created_at, authorId: saved.author_id } : p) } };
      });
    } catch (err) {
      setTopicDetails((prev) => {
        const cur = prev[activeTopicId];
        if (!cur || cur.error) return prev;
        return { ...prev, [activeTopicId]: { ...cur, posts: (cur.posts || []).filter((p) => p.id !== optimistic.id) } };
      });
      setTopics((prev) => prev.map((t) => t.id === activeTopicId ? { ...t, replyCount: Math.max((t.replyCount ?? 1) - 1, 0) } : t));
      setFormError(err.message || "Something went wrong while saving your reply.");
    } finally { setIsSubmitting(false); }
  };

  const originalPost = activeTopicDetails?.posts?.[0] ?? null;
  const threadReplies = activeTopicDetails?.posts?.slice(1) ?? [];

  return (
    <>
      <style>{ANIM_STYLE}</style>

      <Navbar hideSubbrand />

      {/* ── Page body ── */}
      <main style={{ backgroundColor: "#FAF3EC", minHeight: "calc(100vh - 64px)", paddingBottom: "60px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 24px 0" }}>

          {/* Heading + start button */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", marginBottom: "28px" }}>
            <div>
              <h1 style={{ fontFamily: "'Sora', sans-serif", fontSize: "clamp(26px,3vw,36px)", fontWeight: 800, color: "#06164F", margin: "0 0 6px", lineHeight: 1.2 }}>
                All <span style={{ color: "#D68A2E" }}>Discussions</span>
              </h1>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#5f5e5a", margin: 0, lineHeight: 1.5 }}>
                Everything the community is talking about — start or join a conversation.
              </p>
            </div>
            <button type="button"
              style={{ display: "inline-flex", alignItems: "center", gap: "6px", backgroundColor: "#c94f0c", color: "#FAF3EC", borderRadius: "8px", padding: "10px 18px", fontSize: "13px", fontFamily: "'Inter', sans-serif", fontWeight: 500, border: "none", cursor: "pointer", whiteSpace: "nowrap", transition: "opacity 0.2s", flexShrink: 0 }}
              onClick={openNewTopicModal}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <Plus size={14} strokeWidth={2.5} />
              Start a discussion
            </button>
          </div>

          {/* Topic list / states */}
          {pageError ? (
            <div style={{ color: "#c94f0c", fontFamily: "'Inter', sans-serif", fontSize: "14px", padding: "20px", backgroundColor: "#fff", borderRadius: "12px", border: "1px solid #e5e2d8" }}>
              {pageError}
            </div>
          ) : loadingTopics ? (
            <div style={{ display: "grid", gap: "12px" }}>
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{ backgroundColor: "#fff", borderRadius: "12px", border: "1px solid #e5e2d8", padding: "18px 20px", display: "flex", gap: "12px", alignItems: "flex-start", opacity: 0.55 + i * 0.07 }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "#e5e2d8", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ height: "14px", backgroundColor: "#e5e2d8", borderRadius: "6px", width: `${55 + (i % 3) * 15}%`, marginBottom: "8px" }} />
                    <div style={{ height: "11px", backgroundColor: "#eeebe3", borderRadius: "6px", width: "35%" }} />
                  </div>
                </div>
              ))}
            </div>
          ) : topics.length === 0 ? (
            <div style={{ backgroundColor: "#fff", borderRadius: "12px", border: "1px solid #e5e2d8", padding: "48px 24px", textAlign: "center", fontFamily: "'Inter', sans-serif", color: "#5f5e5a", fontSize: "14px" }}>
              No discussions yet.{" "}
              <button type="button" onClick={openNewTopicModal} style={{ border: "none", background: "transparent", color: "#c94f0c", cursor: "pointer", fontSize: "14px", fontFamily: "'Inter', sans-serif", textDecoration: "underline", padding: 0 }}>
                Start the first one!
              </button>
            </div>
          ) : (
            <div
              ref={listRef}
              style={{
                display: "grid",
                gap: "12px",
              }}
            >
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  className="dp-row"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #E5E7EB",
                    borderRadius: "16px",
                    boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
                    overflow: "hidden",
                  }}
                >
                  <button type="button" onClick={() => openTopicDetail(topic.id)}
                    style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "18px 22px", width: "100%", border: "none", backgroundColor: "transparent", cursor: "pointer", textAlign: "left", transition: "background-color 0.15s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FAFAF8")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    <Avatar name={topic.authorName} seed={topic.authorId || topic.id} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: "14px", fontWeight: 500, color: "#1a2a4a", fontFamily: "'Inter', sans-serif", lineHeight: 1.55, whiteSpace: "pre-wrap", overflowWrap: "anywhere", marginBottom: "4px" }}>
                        {topic.body}
                      </p>
                      <p style={{ fontSize: "12px", color: "#888780", fontFamily: "'Inter', sans-serif" }}>
                        {[topic.authorName, topic.authorDesignation, formatTimeAgo(topic.created_at)].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#5f5e5a", fontFamily: "'Inter', sans-serif", flexShrink: 0 }}>
                      <MessageCircle size={13} strokeWidth={1.8} />
                      {topic.replyCount}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {!loadingTopics && topics.length > 0 && (
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#888780", marginTop: "14px", textAlign: "right" }}>
              {topics.length} discussion{topics.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
      </main>

      {/* ── New topic modal ── */}
      {isNewTopicModalOpen && (
        <div style={overlayStyle} onClick={closeNewTopicModal}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "560px", backgroundColor: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 18px 70px rgba(0,0,0,0.22)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
              <div>
                <h3 style={{ margin: 0, color: "#1a2a4a", fontSize: "20px", fontFamily: "'Sora', sans-serif" }}>Start a discussion</h3>
                <p style={{ margin: "4px 0 0", color: "#5f5e5a", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>Share your thoughts with the community.</p>
              </div>
              <button type="button" onClick={closeNewTopicModal} style={{ border: "none", background: "transparent", cursor: "pointer", color: "#5f5e5a" }}><X size={20} /></button>
            </div>
            {formError && <div style={{ marginBottom: "12px", color: "#c94f0c", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>{formError}</div>}
            <form onSubmit={handleNewTopicSubmit} style={{ display: "grid", gap: "12px" }}>
              {!showIdentityForm && storedIdentity ? (
                <div style={{ fontSize: "13px", color: "#5f5e5a", fontFamily: "'Inter', sans-serif" }}>
                  Posting as <span style={{ fontWeight: 600, color: "#1a2a4a" }}>{storedIdentity.name || storedIdentity.email}</span>{" "}
                  <button type="button" onClick={() => { setShowIdentityForm(true); setIdentityData(storedIdentity); }} style={linkBtnStyle}>not you?</button>
                </div>
              ) : (
                <>
                  <label style={{ display: "grid", gap: "6px", fontSize: "13px", color: "#1a2a4a", fontFamily: "'Inter', sans-serif" }}>
                    <span>Name</span>
                    <input value={identityData.name} onChange={(e) => setIdentityData((p) => ({ ...p, name: e.target.value }))} placeholder="Your full name" style={inputStyle} />
                  </label>
                  <label style={{ display: "grid", gap: "6px", fontSize: "13px", color: "#1a2a4a", fontFamily: "'Inter', sans-serif" }}>
                    <span>Designation</span>
                    <input value={identityData.designation} onChange={(e) => setIdentityData((p) => ({ ...p, designation: e.target.value }))} placeholder="Software Engineer" style={inputStyle} />
                  </label>
                  <label style={{ display: "grid", gap: "6px", fontSize: "13px", color: "#1a2a4a", fontFamily: "'Inter', sans-serif" }}>
                    <span>Email</span>
                    <input type="email" value={identityData.email} onChange={(e) => setIdentityData((p) => ({ ...p, email: e.target.value }))} placeholder="you@example.com" required style={inputStyle} />
                  </label>
                </>
              )}
              <label style={{ display: "grid", gap: "6px", fontSize: "13px", color: "#1a2a4a", fontFamily: "'Inter', sans-serif" }}>
                <span>Comment</span>
                <textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Share your view or question..." rows={6} style={{ ...inputStyle, resize: "vertical" }} />
              </label>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "4px" }}>
                <button type="button" onClick={closeNewTopicModal} style={{ border: "1px solid #e1d9ce", backgroundColor: "#fff", color: "#1a2a4a", borderRadius: "10px", padding: "10px 14px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "13px" }}>Cancel</button>
                <button type="submit" disabled={isSubmitting} style={{ border: "none", backgroundColor: "#c94f0c", color: "#fff", borderRadius: "10px", padding: "10px 14px", cursor: "pointer", opacity: isSubmitting ? 0.8 : 1, fontFamily: "'Inter', sans-serif", fontSize: "13px" }}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Topic detail / reply modal ── */}
      {isTopicDetailOpen && (
        <div style={overlayStyle} onClick={closeTopicDetail}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "680px", maxHeight: "90vh", backgroundColor: "#fff", borderRadius: "16px", boxShadow: "0 18px 70px rgba(0,0,0,0.22)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* modal header */}
            <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid #efece3", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", flexShrink: 0 }}>
              <div style={{ minWidth: 0 }}>
                {detailsLoading && !activeTopicDetails ? (
                  <div style={{ color: "#5f5e5a", fontSize: "14px", fontFamily: "'Inter', sans-serif" }}>Loading discussion…</div>
                ) : activeTopicDetails?.error ? (
                  <div style={{ color: "#c94f0c", fontSize: "14px", fontFamily: "'Inter', sans-serif" }}>{activeTopicDetails.error}</div>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "8px" }}>
                    <h3 style={{ margin: 0, color: "#1a2a4a", fontSize: "20px", fontFamily: "'Sora', sans-serif", lineHeight: 1.3 }}>{activeTopicDetails?.title}</h3>
                    {activeTopicDetails?.category && <CategoryBadge category={activeTopicDetails.category} />}
                  </div>
                )}
              </div>
              <button type="button" onClick={closeTopicDetail} style={{ border: "none", background: "transparent", cursor: "pointer", color: "#5f5e5a", flexShrink: 0 }}><X size={20} /></button>
            </div>

            {/* thread body */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
              {detailsLoading && !activeTopicDetails ? (
                <div style={{ color: "#5f5e5a", fontSize: "13px", fontFamily: "'Inter', sans-serif", padding: "12px 0" }}>Loading thread…</div>
              ) : activeTopicDetails?.error ? null : (
                <>
                  {originalPost && (
                    <div style={{ backgroundColor: "#FAF3EC", borderRadius: "12px", padding: "14px 16px", marginBottom: "18px" }}>
                      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                        <Avatar name={originalPost.authorName || activeTopicDetails.authorName} seed={originalPost.authorId || activeTopicDetails.authorId} size={40} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: "13px", fontWeight: 600, color: "#1a2a4a", fontFamily: "'Inter', sans-serif", marginBottom: "2px" }}>
                            {originalPost.authorName || activeTopicDetails.authorName}
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#888780", fontFamily: "'Inter', sans-serif", marginBottom: "8px" }}>
                            {[originalPost.authorDesignation || activeTopicDetails.authorDesignation, formatTimeAgo(originalPost.created_at || activeTopicDetails.created_at)].filter(Boolean).join(" · ")}
                          </div>
                            <div style={{ fontSize: "14px", color: "#1a2a4a", fontFamily: "'Inter', sans-serif", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                              {originalPost.content}
                            </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {threadReplies.length === 0 ? (
                    <div style={{ color: "#5f5e5a", fontSize: "13px", fontFamily: "'Inter', sans-serif", textAlign: "center", padding: "20px 0" }}>Be the first to reply</div>
                  ) : (
                    <div style={{ display: "grid", gap: "12px" }}>
                      {threadReplies.map((post) => (
                        <div key={post.id} style={{ border: "1px solid #efece3", borderRadius: "12px", padding: "12px 14px" }}>
                          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                            <Avatar name={post.authorName} seed={post.authorId || post.id} size={32} />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: "13px", fontWeight: 600, color: "#1a2a4a", fontFamily: "'Inter', sans-serif" }}>
                                {post.authorName}
                              </div>
                              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#888780", fontFamily: "'Inter', sans-serif", marginBottom: "6px" }}>
                                {[post.authorDesignation, formatTimeAgo(post.created_at)].filter(Boolean).join(" · ")}
                              </div>
                                <div style={{ fontSize: "14px", color: "#1a2a4a", fontFamily: "'Inter', sans-serif", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                                  {post.content}
                                </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* reply form */}
            <div style={{ borderTop: "1px solid #efece3", padding: "16px 24px 20px", backgroundColor: "#fff", flexShrink: 0 }}>
              {formError && <div style={{ marginBottom: "10px", color: "#c94f0c", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>{formError}</div>}
              <form onSubmit={handleTopicReplySubmit} style={{ display: "grid", gap: "10px" }}>
                {!showIdentityForm && storedIdentity ? (
                  <div style={{ fontSize: "13px", color: "#5f5e5a", fontFamily: "'Inter', sans-serif" }}>
                    Replying as <span style={{ fontWeight: 600, color: "#1a2a4a" }}>{storedIdentity.name || storedIdentity.email}</span>{" "}
                    <button type="button" onClick={() => { setShowIdentityForm(true); setIdentityData(storedIdentity); }} style={linkBtnStyle}>not you?</button>
                  </div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px" }}>
                    <input value={identityData.name} onChange={(e) => setIdentityData((p) => ({ ...p, name: e.target.value }))} placeholder="Name" style={inputStyle} />
                    <input value={identityData.designation} onChange={(e) => setIdentityData((p) => ({ ...p, designation: e.target.value }))} placeholder="Designation" style={inputStyle} />
                    <input type="email" value={identityData.email} onChange={(e) => setIdentityData((p) => ({ ...p, email: e.target.value }))} placeholder="Email" required style={inputStyle} />
                  </div>
                )}
                <textarea value={replyContent} onChange={(e) => setReplyContent(e.target.value)} placeholder="Write your reply..." rows={3} style={{ ...inputStyle, resize: "vertical" }} />
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button type="submit" disabled={isSubmitting || detailsLoading}
                    style={{ border: "none", backgroundColor: "#1a2a4a", color: "#fff", borderRadius: "10px", padding: "10px 16px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "13px", opacity: isSubmitting || detailsLoading ? 0.8 : 1 }}>
                    {isSubmitting ? "Posting..." : "Post reply"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
