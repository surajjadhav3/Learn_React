import SectionTitle from '../../components/common/SectionTitle'
import AlbumCard from '../../components/common/AlbumCard'
import { albumCategories } from '../../utils/constants'

const Albums = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Albums"
          subtitle="Explore our curated photo stories across different categories"
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {albumCategories.map((album, index) => (
            <AlbumCard
              key={album.id}
              id={album.id}
              title={album.title}
              cover={album.cover}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Albums

