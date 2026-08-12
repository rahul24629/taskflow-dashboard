# TaskFlow Dashboard

A small task management dashboard built with React + React Router, talking to the
[JSONPlaceholder](https://jsonplaceholder.typicode.com/guide/) mock API. No CSS
frameworks — everything is plain CSS.

## Features

- Task list pulled from `GET /todos?_limit=10`
- Add a task (`POST /todos`) — input/button disable while the request is in flight
- Toggle complete / incomplete (`PATCH /todos/:id`) with a strikethrough on completed tasks
- Delete a task(`DELETE /todos/:id`)
- Completed counter in the header
- Loading, error (with retry), and empty states
- Click a task to open `/tasks/:id` and see the full details (Task ID, User ID,
  Title, Status, a placeholder description, Back button, Delete button)
- Responsive layout — works fine on phone, tablet, and desktop widths

### About the "persistence" thing

JSONPlaceholder is a fake REST API — it accepts POST/PATCH/DELETE and responds
like a real server would, but nothing is actually saved on their end. So the app
still calls the real endpoints (you'll see the network requests go out), but all
the CRUD operations update local React state directly, which is what actually
drives the UI. That's expected behavior per the assignment, not a bug.

One side note: JSONPlaceholder always responds to `POST /todos` with `id: 201`,
no matter how many tasks you add. If we used that id directly, every new task
would collide with the next one. So new tasks get a local id (`Date.now()`)
instead, just so React's `key` prop and routing to `/tasks/:id` keep working
correctly.

## Tech stack

- React 19 (Vite)
- React Router DOM v7
- Plain CSS (no Tailwind/Bootstrap/etc.)
- Fetch API

## Project structure

```
src/
  api/todos.js           # all the fetch calls to JSONPlaceholder live here
  components/
    Header.jsx
    AddTaskForm.jsx
    TaskItem.jsx
  pages/
    Dashboard.jsx         # main task list view
    TaskDetails.jsx        # /tasks/:id view
  App.jsx                 # routes + the shared task state (lifted here so
                           # both pages can read/update the same list)
  main.jsx                 # entry point, wraps App in BrowserRouter
  index.css                # all styling
```

## Getting started

You'll need Node.js 18+ installed.

```bash
# install dependency
npm install

# run the server
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

### Other scripts

```bash
npm run build    
npm run preview   
```

## Notes

- Tasks added on the dashboard are also what you'll see if you click into
  `/tasks/:id` — the details page checks in-memory state first before
  falling back to `GET /todos/:id`, so newly created tasks (which don't
  actually exist on JSONPlaceholder's server) still work correctly.
- If a PATCH/DELETE request genuinely fails (network error, etc.) the UI
  rolls back the optimistic update.
