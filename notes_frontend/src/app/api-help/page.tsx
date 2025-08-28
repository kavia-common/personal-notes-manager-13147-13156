export default function ApiHelp() {
  return (
    <div className="prose max-w-none">
      <h1 className="text-2xl font-semibold mb-2">API Usage</h1>
      <p className="text-[var(--muted-foreground)] mb-4">
        The frontend expects a backend providing the following REST endpoints. Configure the base URL via <code>NEXT_PUBLIC_NOTES_API_URL</code>.
      </p>

      <ul className="list-disc pl-6 space-y-1">
        <li>
          <code>POST /auth/login</code> - body: <code>{"{ email, password }"}</code> →{" "}
          <code>{"{ token, user }"}</code>
        </li>
        <li>
          <code>POST /auth/signup</code> - body: <code>{"{ email, password }"}</code> →{" "}
          <code>{"{ token, user }"}</code>
        </li>
        <li>
          <code>GET /auth/me</code> - headers: <code>Authorization: Bearer &lt;token&gt;</code> →{" "}
          <code>{"{ id, email }"}</code>
        </li>
        <li>
          <code>GET /notes?q=&amp;category=</code> - list notes
        </li>
        <li>
          <code>GET /notes/:id</code> - get note by id
        </li>
        <li>
          <code>POST /notes</code> - body: <code>{"{ title, content, category? }"}</code> → note
        </li>
        <li>
          <code>PUT /notes/:id</code> - body: <code>{"{ title?, content?, category? }"}</code> → note
        </li>
        <li>
          <code>DELETE /notes/:id</code> - delete note
        </li>
      </ul>

      <p className="text-sm text-[var(--muted-foreground)] mt-4">
        Update <code>src/lib/api.ts</code> if your backend uses different routes or shapes.
      </p>
    </div>
  );
}
