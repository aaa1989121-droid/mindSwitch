import React, { useEffect, useMemo, useState } from "react";
import TextBox from "../components/TextBox.jsx";
import FilterButton from "../components/FilterButton.jsx";
import PerspectiveCard from "../components/PerspectiveCard.jsx";
import { api } from "../services/api.js";

const TAGS = ["All", "Stress", "Study", "Mood", "Goals"];

export default function MindLab() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [tag, setTag] = useState("Mood");
  const [filter, setFilter] = useState("All");

  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setErr("");
        setLoading(true);

        const res = await api.get("/todos?limit=20");
        const items = (res.data?.todos || []).map((t) => ({
          id: t.id,
          title: `Task #${t.id}`,
          text: t.todo,
          tag: t.completed ? "Goals" : "Study",
          createdAt: new Date().toISOString(),
        }));

        if (alive) setList(items);
      } catch (e) {
        if (alive) setErr("Failed to load from API");
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    if (filter === "All") return list;
    return list.filter((e) => e.tag === filter);
  }, [list, filter]);

  const onAdd = async () => {
    if (!title.trim() || !text.trim()) return;

    try {
      setErr("");
      const payload = { todo: `${title}: ${text}`, completed: false, userId: 1 };

      const res = await api.post("/todos/add", payload);

      const newItem = {
        id: res.data?.id || Date.now(),
        title: title.trim(),
        text: text.trim(),
        tag,
        createdAt: new Date().toISOString(),
      };

      setList((prev) => [newItem, ...prev]);
      setTitle("");
      setText("");
      setTag("Mood");
    } catch (e) {
      setErr("Failed to add (API)");
    }
  };

  const onDelete = async (id) => {
    try {
      setErr("");
      await api.delete(`/todos/${id}`);
      setList((prev) => prev.filter((x) => x.id !== id));
    } catch (e) {
      setList((prev) => prev.filter((x) => x.id !== id));
    }
  };

  return (
    <div className="container">
      <h1 className="pageTitle">MindLab</h1>
      <p className="muted">write here ur note  :</p>

      {err ? <div className="alert">{err}</div> : null}

      <div className="grid2">
        <div className="card">
          <div className="cardTitle">New Entry</div>

          <div className="field">
            <div className="label">Title</div>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <TextBox label="Text" value={text} onChange={setText} rows={5} />

          <div className="field">
            <div className="label">Tag</div>
            <select className="input" value={tag} onChange={(e) => setTag(e.target.value)}>
              <option>Stress</option>
              <option>Study</option>
              <option>Mood</option>
              <option>Goals</option>
            </select>
          </div>

          <button className="btn primary" type="button" onClick={onAdd}>
            Save 
          </button>

        </div>

        <div>
          <div className="row">
            {TAGS.map((t) => (
              <FilterButton key={t} active={filter === t} onClick={() => setFilter(t)}>
                {t}
              </FilterButton>
            ))}
          </div>

          {loading ? (
            <div className="empty">Loading from API…</div>
          ) : filtered.length === 0 ? (
            <div className="empty">No entries.</div>
          ) : (
            <div className="list">
              {filtered.map((item) => (
                <div key={item.id} className="listItem">
                  <PerspectiveCard title={`${item.title} • ${item.tag}`} text={item.text} />
                  <button className="btn small danger" onClick={() => onDelete(item.id)}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
