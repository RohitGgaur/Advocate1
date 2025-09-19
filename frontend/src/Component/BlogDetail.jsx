import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import apiService from '../services/api'

function BlogDetail() {
	const { id } = useParams()
	const navigate = useNavigate()
	const [blog, setBlog] = useState(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState(null)

	useEffect(() => {
		loadBlog()
	}, [id])

	const loadBlog = async () => {
		try {
			setLoading(true)
			const response = await apiService.getBlog(id)
			console.log('Blog detail response:', response)
			setBlog(response.blog)
		} catch (error) {
			console.error('Error loading blog:', error)
			setError('Failed to load blog')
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

	const goBack = () => {
		navigate('/blog')
	}

	if (loading) {
		return (
			<div style={{ backgroundColor: '#8b8b8b', minHeight: '100vh' }}>
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
					<div className="text-center py-12">
						<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
						<p className="text-white/90 mt-4">Loading blog...</p>
					</div>
				</div>
			</div>
		)
	}

	if (error || !blog) {
		return (
			<div style={{ backgroundColor: '#8b8b8b', minHeight: '100vh' }}>
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
					<div className="text-center py-12">
						<div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto">
							<div className="text-6xl mb-4">❌</div>
							<h3 className="text-xl font-semibold text-white mb-2">Blog Not Found</h3>
							<p className="text-white/90 mb-4">The blog you're looking for doesn't exist or has been removed.</p>
							<button 
								onClick={goBack}
								className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg transition-colors"
							>
								← Back to Blog
							</button>
						</div>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div style={{ backgroundColor: '#8b8b8b', minHeight: '100vh' }}>
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				{/* Back Button */}
				<button 
					onClick={goBack}
					className="mb-8 inline-flex items-center text-white/80 hover:text-white transition-colors group"
				>
					<svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
					</svg>
					Back to Blog
				</button>

				{/* Blog Content */}
				<article className="bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl">
					{/* Blog Image */}
					{blog.image && (
						<div className="aspect-w-16 aspect-h-9">
							<img
								src={blog.image}
								alt={blog.title}
								className="w-full h-64 md:h-80 object-cover"
								onError={(e) => {
									e.target.src = 'https://picsum.photos/800/400?random=' + Math.floor(Math.random() * 1000)
								}}
							/>
						</div>
					)}

					<div className="p-8 md:p-12">
						{/* Blog Meta */}
						<div className="flex flex-wrap items-center justify-between mb-6 text-sm text-white/70">
							<div className="flex items-center space-x-4">
								<span>{formatDate(blog.createdAt || blog.created_at || new Date())}</span>
								<span>•</span>
								<span>{blog.views || 0} views</span>
								<span>•</span>
								<span>By {blog.author?.username || 'Admin'}</span>
							</div>
							<div className="flex items-center space-x-2">
								<span className="px-2 py-1 bg-white/20 rounded-full text-xs">
									{blog.category || 'General'}
								</span>
							</div>
						</div>

						{/* Blog Title */}
						<h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
							{blog.title || 'Untitled Blog'}
						</h1>

						{/* Blog Excerpt */}
						{blog.excerpt && (
							<p className="text-xl text-white/90 mb-8 leading-relaxed border-l-4 border-yellow-400 pl-6">
								{blog.excerpt}
							</p>
						)}

						{/* Blog Content */}
						<div className="prose prose-lg prose-invert max-w-none">
							<div 
								className="text-white/90 leading-relaxed space-y-4"
								dangerouslySetInnerHTML={{ 
									__html: blog.content || 'No content available.' 
								}}
							/>
						</div>

						{/* Blog Tags */}
						{blog.tags && blog.tags.length > 0 && (
							<div className="mt-8 pt-6 border-t border-white/20">
								<h3 className="text-lg font-semibold text-white mb-4">Tags</h3>
								<div className="flex flex-wrap gap-2">
									{blog.tags.map((tag, index) => (
										<span 
											key={index}
											className="px-3 py-1 bg-white/20 rounded-full text-sm text-white/80 hover:bg-white/30 transition-colors cursor-pointer"
										>
											#{tag}
										</span>
									))}
								</div>
							</div>
						)}

						{/* Action Buttons */}
						<div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap gap-4">
							<button 
								onClick={goBack}
								className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center"
							>
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
								</svg>
								Back to Blog
							</button>
							<button 
								onClick={() => window.print()}
								className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center"
							>
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
								</svg>
								Print
							</button>
						</div>
					</div>
				</article>
			</div>
		</div>
	)
}

export default BlogDetail
