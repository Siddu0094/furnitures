import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogsAPI } from '../utils/api';

const BlogsPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await blogsAPI.getAll();
        const normalizedBlogs = response.data.map((blog) => ({
          ...blog,
          title: blog.Name || blog.title || 'Untitled',
          content: blog.description || blog.content || '',
          image: blog.imageLink || blog.image || '',
          author: blog.postBy || blog.author || 'FurniPro Team',
          tags: Array.isArray(blog.tags)
            ? blog.tags
            : typeof blog.tags === 'string'
            ? blog.tags.split(',').map((tag) => tag.trim()).filter(Boolean)
            : [],
        }));
        setBlogs(normalizedBlogs);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const filtered = blogs.filter(
    (blog) =>
      blog.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.content?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="text-center py-12">Loading blogs...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-primary text-white rounded-lg p-12 text-center">
        <h1 className="text-4xl font-bold mb-4">FurniPro Blog</h1>
        <p className="text-xl">Tips, trends, and inspiration for your home</p>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search blogs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Blogs Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((blog) => (
            <Link
              key={blog.id}
              to={`/blogs/${blog.id}`}
              className="card overflow-hidden hover:shadow-xl transition"
            >
              {blog.image && (
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  {blog.tags?.map((tag) => (
                    <span key={tag} className="bg-light px-3 py-1 rounded-full text-xs font-semibold text-primary">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {blog.content}
                </p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{blog.author}</span>
                  <span>{blog.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg">
          <p className="text-2xl text-gray-500">No blogs found</p>
        </div>
      )}
    </div>
  );
};

export default BlogsPage;
