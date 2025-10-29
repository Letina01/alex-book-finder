import React from 'react'


export default function SearchBar({ value, onChange }) {
return (
<div className="w-full">
<label htmlFor="search" className="sr-only">Search books by title</label>
<div className="flex gap-2">
<input
id="search"
type="search"
value={value}
onChange={(e) => onChange(e.target.value)}
placeholder={"Search books by title (e.g. \"Harry Potter\")"}
className="flex-1 rounded-md border border-gray-200 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
/>
<button
type="button"
onClick={() => onChange(value)}
className="px-4 py-3 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700 focus:outline-none"
>
Search
</button>
</div>
</div>
)
}