import React from 'react'


function getCoverUrl(cover_i) {
if (!cover_i) return null
return `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg`
}


export default function BookCard({ book }) {
const title = book.title || 'No title'
const authors = book.author_name ? book.author_name.join(', ') : 'Unknown'
const year = book.first_publish_year || (book.publish_year && book.publish_year[0]) || '—'
const cover = getCoverUrl(book.cover_i)


return (
<article className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
<div className="h-56 bg-gray-100 flex items-center justify-center">
{cover ? (
<img src={cover} alt={`${title} cover`} className="object-contain h-full w-full" />
) : (
<div className="text-gray-400">No Cover</div>
)}
</div>


<div className="p-4">
<h3 className="text-sm font-semibold overflow-hidden" title={title}>{title}</h3>
<p className="text-xs text-gray-500 mt-1">{authors}</p>
<div className="mt-3 text-xs text-gray-400">First published: {year}</div>
</div>
</article>
)
}