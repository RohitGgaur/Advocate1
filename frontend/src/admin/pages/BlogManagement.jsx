import { useState, useEffect } from 'react'
import apiService from '../../services/api'

function BlogManagement() {
	const [blogs, setBlogs] = useState([])
	const [loading, setLoading] = useState(true)

	const [showModal, setShowModal] = useState(false)
	const [editingBlog, setEditingBlog] = useState(null)
	const [formData, setFormData] = useState({
		title: '',
		excerpt: '',
		content: '',
		image: '',
		status: 'draft'
	})
	const [selectedFile, setSelectedFile] = useState(null)
	const [imagePreview, setImagePreview] = useState(null)
	const [saving, setSaving] = useState(false)

	// Load blogs on component mount
	useEffect(() => {
		loadBlogs()
	}, [])

	const loadBlogs = async () => {
		try {
			setLoading(true)
			const response = await apiService.getBlogs()
			console.log('Admin - Full response:', response)
			console.log('Admin - Blogs array:', response.blogs)
			if (response.blogs && response.blogs.length > 0) {
				console.log('Admin - First blog:', response.blogs[0])
				console.log('Admin - First blog image:', response.blogs[0].image)
			}
			setBlogs(response.blogs || [])
		} catch (error) {
			console.error('Error loading blogs:', error)
			alert('Failed to load blogs')
		} finally {
			setLoading(false)
		}
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		
		if (saving) return // Prevent multiple submissions
		
		// Use the exact image URL as provided by admin
		let fixedFormData = { ...formData }
		
		console.log('Submitting blog with formData:', fixedFormData)
		try {
			setSaving(true)
			
			if (editingBlog) {
				console.log('Updating blog:', editingBlog.id || editingBlog._id, fixedFormData)
				const blogId = editingBlog.id || editingBlog._id
				const response = await apiService.updateBlog(blogId, fixedFormData)
				console.log('Update response:', response)
				await loadBlogs() // Reload blogs
				alert('Blog updated successfully!')
			} else {
				console.log('Creating new blog:', fixedFormData)
				const response = await apiService.createBlog(fixedFormData)
				console.log('Create response:', response)
				await loadBlogs() // Reload blogs
				alert('Blog created successfully!')
			}
			
			// Dispatch blog change event for real-time updates
			window.dispatchEvent(new CustomEvent('blogChanged'))
			
			setShowModal(false)
			setEditingBlog(null)
			setFormData({ title: '', excerpt: '', content: '', image: '', status: 'draft' })
			setSelectedFile(null)
			setImagePreview(null)
		} catch (error) {
			console.error('Error saving blog:', error)
			alert(`Error: ${error.message || 'Failed to save blog'}`)
		} finally {
			setSaving(false)
		}
	}

	const handleEdit = (blog) => {
		setEditingBlog(blog)
		setFormData({
			title: blog.title,
			excerpt: blog.excerpt,
			content: blog.content || '',
			image: blog.image,
			status: blog.status
		})
		// Clear file selection when editing (using existing image)
		setSelectedFile(null)
		setImagePreview(null)
		setShowModal(true)
	}

	const handleDelete = async (id) => {
		if (window.confirm('Are you sure you want to delete this blog?')) {
			try {
				console.log('Deleting blog with ID:', id)
				const response = await apiService.deleteBlog(id)
				console.log('Delete response:', response)
				await loadBlogs() // Reload blogs
				
				// Dispatch blog change event for real-time updates
				window.dispatchEvent(new CustomEvent('blogChanged'))
				alert('Blog deleted successfully!')
			} catch (error) {
				console.error('Error deleting blog:', error)
				alert(`Error: ${error.message || 'Failed to delete blog'}`)
			}
		}
	}

	const openModal = () => {
		setEditingBlog(null)
		setFormData({ title: '', excerpt: '', content: '', image: '', status: 'draft' })
		setSelectedFile(null)
		setImagePreview(null)
		setShowModal(true)
	}

	const fixImageUrl = (url) => {
		// Use the exact URL as provided by admin, no changes
		return url
	}

	const handleFileChange = (e) => {
		const file = e.target.files[0]
		if (file) {
			// Check file size (limit to 500KB for better performance)
			const maxSize = 500 * 1024 // 500KB
			if (file.size > maxSize) {
				alert(`File size too large! Please select an image smaller than ${maxSize / 1024}KB. Current file: ${(file.size / 1024).toFixed(1)}KB`)
				e.target.value = '' // Clear the input
				return
			}
			
			setSelectedFile(file)
			
			// Create preview URL
			const reader = new FileReader()
			reader.onload = (e) => {
				setImagePreview(e.target.result)
				// Set the data URL as the image in formData
				setFormData({...formData, image: e.target.result})
			}
			reader.readAsDataURL(file)
		}
	}

	const handleImageUrlChange = (e) => {
		const url = e.target.value
		setFormData({...formData, image: url})
		// Clear file selection when URL is entered
		if (url) {
			setSelectedFile(null)
			setImagePreview(null)
		}
	}

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex justify-between items-center">
				<h1 className="text-3xl font-bold text-gray-900">Blog Management</h1>
				<div className="flex space-x-3">
					<button
						onClick={loadBlogs}
						className="bg-gray-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-600 transition-colors"
					>
						🔄 Refresh
					</button>
					<button
						onClick={openModal}
						className="bg-brand text-white px-6 py-3 rounded-lg font-medium hover:bg-brand/90 transition-colors"
					>
						+ Add New Blog
					</button>
				</div>
			</div>

			{/* Test Content */}
			<div className="bg-white rounded-2xl shadow-lg p-6">
				<h2 className="text-xl font-bold text-gray-900 mb-4">Blog Management Page</h2>
				<p className="text-gray-600">This is the blog management page. If you can see this, the routing is working!</p>
			</div>

			{/* Blogs List */}
			<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Blog
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Status
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Views
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Created
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{loading ? (
								<tr>
									<td colSpan="5" className="px-6 py-8 text-center text-gray-500">
										Loading blogs...
									</td>
								</tr>
							) : blogs.length === 0 ? (
								<tr>
									<td colSpan="5" className="px-6 py-8 text-center text-gray-500">
										No blogs found. Create your first blog!
									</td>
								</tr>
							) : (
								blogs.map((blog) => (
									<tr key={blog._id} className="hover:bg-gray-50">
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="flex items-center">
												{blog.image ? (
													<img
														className="h-12 w-12 rounded-lg object-cover"
														src={blog.image}
														alt={blog.title}
														onLoad={() => console.log('Admin table image loaded:', blog.image)}
														onError={(e) => {
															console.log('Admin table image failed:', blog.image)
															e.target.src = 'https://picsum.photos/48/48?random=' + Math.floor(Math.random() * 1000)
														}}
													/>
												) : (
													<img
														className="h-12 w-12 rounded-lg object-cover"
														src={`https://picsum.photos/48/48?random=${Math.floor(Math.random() * 1000)}`}
														alt="Random Image"
													/>
												)}
												<div className="ml-4">
													<div className="text-sm font-medium text-gray-900">
														{blog.title || 'Untitled Blog'}
													</div>
													<div className="text-sm text-gray-500">
														{blog.excerpt || 'No excerpt available'}
													</div>
												</div>
											</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
												blog.status === 'published' 
													? 'bg-green-100 text-green-800'
													: 'bg-yellow-100 text-yellow-800'
											}`}>
												{blog.status}
											</span>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
											{blog.views || 0}
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
											{new Date(blog.createdAt || blog.created_at || new Date()).toLocaleDateString()}
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
											<div className="flex space-x-2">
												<button
													onClick={() => handleEdit(blog)}
													className="text-brand hover:text-brand/80"
												>
													Edit
												</button>
												<button
													onClick={() => handleDelete(blog._id)}
													className="text-red-600 hover:text-red-800"
												>
													Delete
												</button>
											</div>
										</td>
									</tr>
								))
							)}
						</tbody>
					</table>
				</div>
			</div>

			{/* Modal */}
			{showModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
					<div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
						<div className="p-6">
							<h2 className="text-2xl font-bold text-gray-900 mb-4">
								{editingBlog ? 'Edit Blog' : 'Add New Blog'}
							</h2>
							
							<form onSubmit={handleSubmit} className="space-y-4">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">
										Title
									</label>
									<input
										type="text"
										value={formData.title}
										onChange={(e) => setFormData({...formData, title: e.target.value})}
										required
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
										placeholder="Enter blog title"
									/>
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">
										Excerpt
									</label>
									<textarea
										value={formData.excerpt}
										onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
										required
										rows="3"
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
										placeholder="Enter blog excerpt"
									/>
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">
										Content
									</label>
									<textarea
										value={formData.content}
										onChange={(e) => setFormData({...formData, content: e.target.value})}
										required
										rows="6"
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
										placeholder="Enter blog content"
									/>
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">
										Blog Image
									</label>
									
									{/* File Upload Option */}
									<div className="mb-4">
										<label className="block text-sm font-medium text-gray-600 mb-2">
											Upload Image File
										</label>
										<input
											type="file"
											accept="image/*"
											onChange={handleFileChange}
											className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-brand file:text-white hover:file:bg-brand/90"
										/>
										<p className="text-xs text-gray-500 mt-1">
											Maximum file size: 500KB (recommended). Backend supports up to 10MB.
										</p>
										{selectedFile && (
											<div className="mt-2">
												<p className="text-xs text-green-600">
													Selected: {selectedFile.name}
												</p>
												<p className={`text-xs ${selectedFile.size > 500 * 1024 ? 'text-red-600' : 'text-gray-600'}`}>
													Size: {(selectedFile.size / 1024).toFixed(1)} KB
													{selectedFile.size > 500 * 1024 && ' (Too large! Please use URL instead)'}
												</p>
											</div>
										)}
									</div>

									{/* OR Divider */}
									<div className="flex items-center mb-4">
										<div className="flex-1 border-t border-gray-300"></div>
										<span className="px-3 text-sm text-gray-500">OR</span>
										<div className="flex-1 border-t border-gray-300"></div>
									</div>

									{/* URL Input Option */}
									<div>
										<label className="block text-sm font-medium text-gray-600 mb-2">
											Image URL
										</label>
										<input
											type="url"
											value={formData.image}
											onChange={handleImageUrlChange}
											className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
											placeholder="Enter image URL (e.g., https://images.unsplash.com/photo-...)"
										/>
										<p className="text-xs text-gray-500 mt-1">
											Try these working sample URLs: 
											<br />• https://picsum.photos/400/300 (Random image)
											<br />• https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop
										</p>
									</div>

									{/* Image Preview */}
									{formData.image && (
										<div className="mt-4">
											<label className="block text-sm font-medium text-gray-600 mb-2">
												Image Preview
											</label>
											<div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
												<img 
													src={formData.image} 
													alt="Preview" 
													className="max-w-full h-48 object-cover rounded-lg mx-auto"
													onLoad={() => console.log('Preview image loaded:', formData.image)}
													onError={(e) => {
														console.log('Preview image failed:', formData.image)
														e.target.style.display = 'none'
													}}
												/>
											</div>
										</div>
									)}
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">
										Status
									</label>
									<select
										value={formData.status}
										onChange={(e) => setFormData({...formData, status: e.target.value})}
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
									>
										<option value="draft">Draft</option>
										<option value="published">Published</option>
									</select>
								</div>

								<div className="flex justify-end space-x-3 pt-4">
									<button
										type="button"
										onClick={() => setShowModal(false)}
										className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
									>
										Cancel
									</button>
									<button
										type="submit"
										disabled={saving}
										className={`px-6 py-2 rounded-lg transition-colors ${
											saving 
												? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
												: 'bg-brand text-white hover:bg-brand/90'
										}`}
									>
										{saving ? 'Saving...' : (editingBlog ? 'Update Blog' : 'Create Blog')}
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

export default BlogManagement
