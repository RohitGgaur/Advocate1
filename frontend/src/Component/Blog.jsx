import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import apiService from '../services/api'

function Blog() {
	const navigate = useNavigate()
	const [blogs, setBlogs] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState(null)

	useEffect(() => {
		loadBlogs()
		
		// Listen for blog changes to refresh the user blog page
		const handleBlogChange = () => {
			console.log('Blog change detected, refreshing user blog page...')
			loadBlogs()
		}
		
		window.addEventListener('blogChanged', handleBlogChange)
		
		return () => {
			window.removeEventListener('blogChanged', handleBlogChange)
		}
	}, [])

	const loadBlogs = async () => {
		try {
			setLoading(true)
			const response = await apiService.getBlogs({ status: 'published' })
			console.log('Blogs response:', response)
			console.log('Blogs array:', response.blogs)
			if (response.blogs && response.blogs.length > 0) {
				console.log('First blog:', response.blogs[0])
				console.log('First blog title:', response.blogs[0].title)
				console.log('First blog content:', response.blogs[0].content)
				console.log('First blog excerpt:', response.blogs[0].excerpt)
				console.log('First blog image:', response.blogs[0].image)
			}
			setBlogs(response.blogs || [])
		} catch (error) {
			console.error('Error loading blogs:', error)
			setError('Failed to load blogs')
		} finally {
			setLoading(false)
		}
	}

	const formatDate = (dateString) => {
		return new Date(dateString).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		})
	}

	const fixImageUrl = (url) => {
		// Use the exact URL as provided by admin, no changes
		return url
	}

	const handleReadMore = (blogId) => {
		navigate(`/blog/${blogId}`)
	}

	return (
		<div style={{ backgroundColor: '#8b8b8b', minHeight: '100vh' }}>
			<section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
			<div className="text-center mb-12">
				<h2 className="text-4xl font-bold mb-4 text-white">Our Blog</h2>
				<p className="text-white/90 text-lg max-w-2xl mx-auto">
					Insights, updates, and legal tips from our experienced advocates.
				</p>
			</div>

			{loading ? (
				<div className="text-center py-12">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
					<p className="text-white/90 mt-4">Loading blogs...</p>
				</div>
			) : error ? (
				<div className="text-center py-12">
					<p className="text-red-300">{error}</p>
					<button 
						onClick={loadBlogs}
						className="mt-4 bg-white/10 text-white px-6 py-2 rounded-lg hover:bg-white/20 transition-colors"
					>
						Try Again
					</button>
				</div>
			) : blogs.length === 0 ? (
				<div className="text-center py-12">
					<div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto">
						<div className="text-6xl mb-4">📝</div>
						<h3 className="text-xl font-semibold text-white mb-2">No Blogs Yet</h3>
						<p className="text-white/90">No blogs available at the moment. Check back soon!</p>
					</div>
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{blogs.map((blog) => (
						<article 
							key={blog._id} 
							className="bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden hover:bg-white/20 transition-all duration-500 group shadow-lg hover:shadow-2xl hover:-translate-y-2"
						>
							{/* Image Container */}
							<div className="relative overflow-hidden">
								{blog.image ? (
									<img
										src={blog.image}
										alt={blog.title}
										className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
										onLoad={() => console.log('Blog image loaded:', blog.image)}
										onError={(e) => {
											console.log('Blog image failed to load:', blog.image)
											e.target.src = 'https://picsum.photos/400/300?random=' + Math.floor(Math.random() * 1000)
										}}
									/>
								) : (
									<img
										src={`https://picsum.photos/400/300?random=${Math.floor(Math.random() * 1000)}`}
										alt="Random Image"
										className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
									/>
								)}
								{/* Overlay */}
								<div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
								{/* Category Badge */}
								<div className="absolute top-4 left-4">
									<span className="px-3 py-1 bg-yellow-500 text-black text-xs font-semibold rounded-full">
										{blog.category || 'General'}
									</span>
								</div>
							</div>

							{/* Content */}
							<div className="p-6">
								{/* Meta Info */}
								<div className="flex items-center justify-between mb-4">
									<div className="flex items-center space-x-3 text-sm text-white/70">
										<span>{formatDate(blog.createdAt || blog.created_at || new Date())}</span>
										<span>•</span>
										<span>{blog.views || 0} views</span>
									</div>
									<div className="flex items-center space-x-1">
										<svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
											<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
										</svg>
										<span className="text-sm text-white/70">Featured</span>
									</div>
								</div>

								{/* Title */}
								<h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-yellow-300 transition-colors duration-300">
									{blog.title || 'Untitled Blog'}
								</h3>

								{/* Excerpt */}
								<p className="text-white/80 text-sm line-clamp-3 mb-6 leading-relaxed">
									{blog.excerpt || (blog.content ? blog.content.substring(0, 150) + '...' : 'No excerpt available')}
								</p>

								{/* Author and Read More */}
								<div className="flex items-center justify-between">
									<div className="flex items-center space-x-2">
										<div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black text-sm font-bold">
											{(blog.author?.username || 'A').charAt(0).toUpperCase()}
										</div>
										<span className="text-sm text-white/70">
											By {blog.author?.username || 'Admin'}
										</span>
									</div>
									<button 
										className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 flex items-center space-x-1"
										onClick={() => handleReadMore(blog._id)}
									>
										<span>Read More</span>
										<svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
										</svg>
									</button>
								</div>
							</div>
						</article>
					))}
				</div>
			)}
		</section>
		</div>
	)
}

export default Blog 