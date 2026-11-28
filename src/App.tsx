import { profile } from './content/site'

// Temporary placeholder: proves the data file and Tailwind work.
// Replaced by the router and real pages in Phase 3.
function App() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-4xl font-bold">{profile.name}</h1>
      <p className="mt-2 text-xl text-gray-600">{profile.title}</p>
      <p className="mt-4">{profile.tagline}</p>
    </main>
  )
}

export default App
