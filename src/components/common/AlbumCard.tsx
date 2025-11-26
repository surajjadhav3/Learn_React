import { Link } from 'react-router-dom'
import { cdn } from '../../utils/cdn'

interface AlbumCardProps {
  id: string
  title: string
  cover: string
  index?: number
}

const AlbumCard = ({ id, title, cover, index = 0 }: AlbumCardProps) => {
  const processedCover = cdn(cover, { w: 800, q: 'auto', f: 'auto' })

  return (
    <Link
      to={`/album/${id}`}
      className="block rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow bg-white"
    >
      <img
        src={processedCover}
        alt={title}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
    </Link>
  )
}

export default AlbumCard
