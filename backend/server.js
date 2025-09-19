const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increase limit to 10MB for image uploads
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // For form data

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Judicioworks Backend API is running!',
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Server is healthy!',
    status: 'success',
    port: 5000,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'API is working correctly!',
    data: {
      server: 'Express.js',
      cors: 'Enabled',
      json: 'Parsing enabled',
      timestamp: new Date().toISOString()
    }
  });
});

// Sample data
let blogs = [
  {
    id: 1,
    title: "Understanding Family Law in India",
    excerpt: "A comprehensive guide to family law matters...",
    content: "Family law in India is governed by various personal laws...",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop",
    status: "published",
    views: 150,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Criminal Law Updates 2024",
    excerpt: "Latest updates in criminal law...",
    content: "The year 2024 has brought significant changes...",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop",
    status: "draft",
    views: 0,
    createdAt: new Date().toISOString()
  }
];

let users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+91-9876543210",
    caseType: "Family Law",
    status: "new"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+91-9876543211",
    caseType: "Criminal Law",
    status: "in_progress"
  }
];

// Blog Routes
app.get('/api/blogs', (req, res) => {
  res.json({ blogs });
});

app.post('/api/blogs', (req, res) => {
  const newBlog = {
    id: blogs.length + 1,
    ...req.body,
    views: req.body.views || 0,
    createdAt: new Date().toISOString()
  };
  blogs.push(newBlog);
  res.json({ message: 'Blog created successfully', blog: newBlog });
});

app.put('/api/blogs/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const blogIndex = blogs.findIndex(blog => blog.id === id);
  
  if (blogIndex === -1) {
    return res.status(404).json({ message: 'Blog not found' });
  }
  
  blogs[blogIndex] = { ...blogs[blogIndex], ...req.body };
  res.json({ message: 'Blog updated successfully', blog: blogs[blogIndex] });
});

app.delete('/api/blogs/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const blogIndex = blogs.findIndex(blog => blog.id === id);
  
  if (blogIndex === -1) {
    return res.status(404).json({ message: 'Blog not found' });
  }
  
  blogs.splice(blogIndex, 1);
  res.json({ message: 'Blog deleted successfully' });
});

// User Routes
app.get('/api/users', (req, res) => {
  res.json({ users });
});

app.post('/api/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  res.json({ message: 'User created successfully', user: newUser });
});

// Stats Route
app.get('/api/stats', (req, res) => {
  res.json({
    totalBlogs: blogs.length,
    publishedBlogs: blogs.filter(blog => blog.status === 'published').length,
    draftBlogs: blogs.filter(blog => blog.status === 'draft').length,
    totalViews: blogs.reduce((sum, blog) => sum + (blog.views || 0), 0),
    totalUsers: users.length,
    newUsers: users.filter(user => user.status === 'new').length
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Backend Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🧪 Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`📝 Blogs: http://localhost:${PORT}/api/blogs`);
  console.log(`👥 Users: http://localhost:${PORT}/api/users`);
  console.log(`📈 Stats: http://localhost:${PORT}/api/stats`);
});

module.exports = app;