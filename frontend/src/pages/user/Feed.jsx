import React from 'react'
import { Link } from 'react-router-dom';

const items = [
  {
    id: 1,
    img: "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg",
    title: "Lorem ipsum",
  },
  {
    id: 2,
    img: "https://images.pexels.com/photos/459947/pexels-photo-459947.jpeg",
    title: "Lorem ipsum",
  },
  {
    id: 3,
    img: "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg",
    title: "Lorem ipsum",
  },
  {
    id: 4,
    img: "https://images.pexels.com/photos/459947/pexels-photo-459947.jpeg",
    title: "Lorem ipsum",
  },
  {
    id: 5,
    img: "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg",
    title: "Lorem ipsum",
  },
  {
    id: 6,
    img: "https://images.pexels.com/photos/459947/pexels-photo-459947.jpeg",
    title: "Lorem ipsum",
  },
];

const Feed = () => {
  return (
    <div className="min-h-screen bg-[#2d2d2d] px-30 py-25">
      {/* 👉 Gap reduced from gap-8 to gap-4 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2">
        {items.map((item) => (
          <Link
            to={item.img}
            key={item.id}
            className="my-3 rounded-xl w-46 hover:scale-[1.02] transition"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-56 object-cover rounded-lg"
            />
            <p className="text-gray-300 mt-1 text-sm">{item.title}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Feed
