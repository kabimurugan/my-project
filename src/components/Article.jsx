import React from 'react'

const Article = () => {
  return (
    <section className="p-6 max-w-4xl mx-auto">
      {/* Heading */}
      <h2 className="text-2xl font-bold mb-6 text-center">Latest News</h2>

      {/* News Card */}
      <div className="flex flex-col md:flex-row  gap-8 bg-white shadow-xl rounded-lg p-6 hover:shadow-2xl transition duration-300">
        
        {/* Image */}
        <img
          className="w-full md:w-80 rounded-lg object-cover"
          src="https://cdn.pixabay.com/photo/2017/06/26/19/03/news-2444778_960_720.jpg"
          alt="News_img"
        />

        {/* Content */}
        <div className="flex flex-col justify-center text-center">
          <h4 className="text-3xl font-bold mb-3">
            Vite is Revolutionizing Frontend
          </h4>
          <p className="text-gray-600 text-lg">
            Vite is a next-gen frontend tool that delivers ultra-fast development.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Article
