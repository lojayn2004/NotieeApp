import { Show, SignOutButton, useAuth, useUser } from "@clerk/react-router"
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router";
import Icon from "../icons/Icon";
import { createNote, deleteNote as deleteNoteApi, getNotes, updateNote } from "../services/notes";
import type { Note } from "../types/note";

type ViewMode = "grid" | "list";

export default function MainPage() {
  const { getToken } = useAuth();
  const { user } = useUser();
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filter, setFilter] = useState<"all" | "pinned">("all");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "");

  useEffect(() => {
    if (!apiUrl) return;
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const loadedNotes = await getNotes(getToken);
        if (active) setNotes(loadedNotes);
      } catch {
        if (active) setActionError("Could not load notes. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false };
  }, [apiUrl, getToken]);

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return notes
      .filter((note) => filter === "all" || note.pinned)
      .filter((note) => !query || `${note.title} ${note.content}`.toLowerCase().includes(query))
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.updatedAt.localeCompare(a.updatedAt));
  }, [notes, search, filter]);

  function openNewNote() {
    setEditing(null);
    setTitle("");
    setContent("");
    setEditorOpen(true);
  }

  function openNote(note: Note) {
    setEditing(note);
    setTitle(note.title);
    setContent(note.content);
    setEditorOpen(true);
  }

  async function saveNote(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setActionError("");

    if (apiUrl) {
      try {
        const input = { title: title.trim(), content: content.trim() };
        const saved = editing
          ? await updateNote(getToken, editing.noteId, input)
          : await createNote(getToken, input);
        setNotes((current) => editing
          ? current.map((note) => note.noteId === saved.noteId ? { ...saved, pinned: note.pinned } : note)
          : [saved, ...current]);
        setEditorOpen(false);
      } catch {
        setActionError("Could not save the note. Please try again.");
      }
    } else {
      setActionError("The notes API is not configured.");
    }
  }

  async function deleteNote(noteId: string) {
    setActionError("");
    if (!apiUrl) {
      setActionError("The notes API is not configured.");
      return;
    }
    try {
      await deleteNoteApi(getToken, noteId);
      setNotes((current) => current.filter((note) => note.noteId !== noteId));
      setEditorOpen(false);
    } catch {
      setActionError("Could not delete the note. Please try again.");
    }
  }

  async function togglePin(noteId: string) {
    const note = notes.find((item) => item.noteId === noteId);
    if (!note) return;

    const pinned = !note.pinned;
    setActionError("");
    setNotes((current) => current.map((item) => item.noteId === noteId ? { ...item, pinned } : item));

    try {
      await updateNote(getToken, noteId, {
        title: note.title,
        content: note.content,
        pinned,
      });
    } catch {
      setNotes((current) => current.map((item) => item.noteId === noteId ? { ...item, pinned: note.pinned } : item));
      setActionError("Could not update the pinned state. Please try again.");
    }
  }

  const firstName = user?.firstName ?? "My";

  return (
    <>
      <Show when="signed-out">
        <main className="welcome-page">
          <nav className="welcome-nav">
            <div className="brand"><span className="brand-mark"><Icon name="note" /></span>Notiee</div>
            <div className="welcome-actions">
              <Link className="button button-ghost" to="/login">Sign in</Link>
              <Link className="button button-primary" to="/signup">Create account</Link>
            </div>
          </nav>
          <section className="welcome-content">
            <p className="eyebrow">YOUR THOUGHTS, ORGANIZED</p>
            <h1>A calmer place for your <em>notes.</em></h1>
            <p className="welcome-copy">Capture ideas, plan your days, and keep everything important in one beautifully simple space.</p>
            <Link className="button button-primary welcome-cta" to="/signup">Start writing <span>→</span></Link>
          </section>
        </main>
      </Show>

      <Show when="signed-in">
        <main className="notes-app">
          <aside className="sidebar">
            <div className="brand"><span className="brand-mark"><Icon name="note" /></span>Notiee</div>
            <button className="new-note-button" onClick={openNewNote}><Icon name="add" />New note</button>
            <nav className="sidebar-nav">
              <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}><Icon name="note" />All notes<span>{notes.length}</span></button>
              <button className={filter === "pinned" ? "active" : ""} onClick={() => setFilter("pinned")}><Icon name="pin" />Pinned<span>{notes.filter((note) => note.pinned).length}</span></button>
            </nav>
            <div className="sidebar-footer">
              <div className="avatar">{(user?.firstName?.[0] ?? "N").toUpperCase()}</div>
              <div className="user-meta"><strong>{firstName}’s notes</strong><span>{user?.primaryEmailAddress?.emailAddress}</span></div>
              <SignOutButton redirectUrl="/">
                <button className="icon-button" title="Sign out"><Icon name="logout" /></button>
              </SignOutButton>
            </div>
          </aside>

          <section className="workspace">
            <header className="workspace-header">
              <div>
                <p className="workspace-kicker">{filter === "pinned" ? "Important ideas" : "Personal workspace"}</p>
                <h1>{filter === "pinned" ? "Pinned notes" : "All notes"}</h1>
              </div>
              <div className="header-actions">
                <label className="search-box"><Icon name="search" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search notes" /></label>
                <div className="view-toggle">
                  <button className={viewMode === "grid" ? "active" : ""} onClick={() => setViewMode("grid")} title="Grid view"><Icon name="grid" /></button>
                  <button className={viewMode === "list" ? "active" : ""} onClick={() => setViewMode("list")} title="List view"><Icon name="list" /></button>
                </div>
              </div>
            </header>

            {actionError && (
              <div className="action-error" role="alert">
                {actionError}
                <button type="button" onClick={() => setActionError("")}>Dismiss</button>
              </div>
            )}

            {loading ? (
              <div className="empty-state"><div className="spinner" /><p>Loading your notes…</p></div>
            ) : filteredNotes.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon"><Icon name="note" size={32} /></span>
                <h2>{search ? "No matching notes" : filter === "pinned" ? "Nothing pinned yet" : "Create your first note"}</h2>
                <p>{search ? "Try a different search phrase." : "A fresh page is ready whenever an idea arrives."}</p>
                {!search && <button className="button button-primary" onClick={openNewNote}>Create a note</button>}
              </div>
            ) : (
              <div className={`notes-grid ${viewMode}`}>
                {filteredNotes.map((note) => (
                  <article className="note-card" key={note.noteId}>
                    <button className="note-card-main" onClick={() => openNote(note)}>
                      <h2>{note.title}</h2>
                      <p>{note.content}</p>
                    </button>
                    <div className="note-card-footer">
                      <time>{new Date(note.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</time>
                      <div>
                        <button className={`card-action ${note.pinned ? "pinned" : ""}`} onClick={() => togglePin(note.noteId)} title={note.pinned ? "Unpin" : "Pin"}><Icon name="pin" size={17} /></button>
                        <button className="card-action delete" onClick={() => deleteNote(note.noteId)} title="Delete"><Icon name="trash" size={17} /></button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {editorOpen && (
            <div className="editor-overlay" role="dialog" aria-modal="true">
              <form className="note-editor" onSubmit={saveNote}>
                <header>
                  <span>{editing ? "Edit note" : "New note"}</span>
                  <button type="button" className="icon-button" onClick={() => setEditorOpen(false)}><Icon name="close" /></button>
                </header>
                {actionError && <div className="editor-error" role="alert">{actionError}</div>}
                <input className="editor-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Note title" maxLength={200} autoFocus />
                <textarea className="editor-content" value={content} onChange={(event) => setContent(event.target.value)} placeholder="Write something worth remembering…" maxLength={10000} />
                <footer>
                  {editing && <button type="button" className="button button-danger" onClick={() => deleteNote(editing.noteId)}><Icon name="trash" />Delete</button>}
                  <div />
                  <button type="button" className="button button-ghost" onClick={() => setEditorOpen(false)}>Cancel</button>
                  <button type="submit" className="button button-primary" disabled={!title.trim() || !content.trim()}>Save note</button>
                </footer>
              </form>
            </div>
          )}
        </main>
      </Show>
    </>
  )
}
