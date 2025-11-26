import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PhotoProvider, PhotoView } from 'react-photo-view'
import { albumCategories } from '../../utils/constants'
import { cdn } from '../../utils/cdn'

const AlbumDetails = () => {
  const { id } = useParams<{ id: string }>()

  const album = useMemo(
    () => albumCategories.find((a) => a.id === id),
    [id],
  )

  if (!album) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Album not found</h1>
          <p className="text-gray-600 mb-6">
            We couldn't find the album you're looking for. It may have been moved or removed.
          </p>
          <Link
            to="/albums"
            className="inline-flex items-center px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
          >
            Back to Albums
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {album.title}
            </h1>
            <p className="text-gray-600">
              A curated collection of our favorite moments from recent {album.title.toLowerCase()} sessions.
            </p>
          </div>
          <Link
            to="/albums"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
          >
            Back to Albums
          </Link>
        </div>

        <PhotoProvider>
          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 [column-fill:_balance]">
            {album.images.map((imgPath, index) => {
              // preview (blur placeholder)
              const previewSrc = cdn(imgPath, { q: 20, e: 'blur:200', w: 800, f: 'auto' })
              const fullSrc = cdn(imgPath, { q: 'auto', w: 1600, f: 'auto' })
              
              // Debug: Log generated URLs (remove in production)
              if (index === 0) {
                console.log('First image public ID:', imgPath)
                console.log('Preview URL:', previewSrc)
                console.log('Full URL:', fullSrc)
              }
              


              return (
                <PhotoView key={imgPath + index} src={fullSrc}>
                  <div className="mb-4 break-inside-avoid rounded-lg overflow-hidden bg-gray-200">
                    <img
                      src={previewSrc}
                      data-src={fullSrc}
                      className="lazyload w-full h-auto rounded-lg object-cover transition-transform duration-300 hover:scale-[1.02] cursor-zoom-in"
                      alt={album.title}
                    />
                  </div>
                </PhotoView>
              )
            })}
          </div>
        </PhotoProvider>
      </div>
    </div>
  )
}

export default AlbumDetails

