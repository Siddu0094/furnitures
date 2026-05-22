import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogsAPI } from '../utils/api';

const BlogDetailsPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [commenterName, setCommenterName] = useState('');

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await blogsAPI.getById(id);
        const normalizedBlog = {
          ...response.data,
          title: response.data?.Name || response.data?.title || 'Untitled',
          content: response.data?.description || response.data?.content || '',
          image: response.data?.imageLink || response.data?.image || '',
          author: response.data?.postBy || response.data?.author || 'FurniPro Team',
          tags: Array.isArray(response.data?.tags)
            ? response.data.tags
            : typeof response.data?.tags === 'string'
            ? response.data.tags.split(',').map((tag) => tag.trim()).filter(Boolean)
            : [],
        };
        setBlog(normalizedBlog);

        const commentsResponse = await blogsAPI.getComments(id);
        setComments(commentsResponse.data || []);
      } catch (error) {
        console.error('Error fetching blog:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleAddComment = () => {
    if (commentText.trim() && commenterName.trim()) {
      setComments([
        ...comments,
        {
          Name: commenterName,
          Comment: commentText,
          date: new Date().toLocaleDateString(),
        },
      ]);
      setCommentText('');
      setCommenterName('');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading blog...</div>;
  }

  if (!blog) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold">Blog not found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back Button */}
      <Link to="/blogs" className="text-primary hover:text-secondary transition">
        ← Back to Blogs
      </Link>

      {/* Blog Header */}
      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-96 object-cover rounded-lg"
        />
      )}

      <div>
        <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
        <div className="flex gap-4 text-gray-600 mb-4">
          <span>By {blog.author}</span>
          <span>•</span>
          <span>{blog.date}</span>
        </div>

        {blog.tags && (
          <div className="flex gap-2 flex-wrap">
            {blog.tags.map((tag) => (
              <span key={tag} className="bg-light px-3 py-1 rounded-full text-sm font-semibold text-primary">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Blog Content */}
      <div className="bg-white p-8 rounded-lg shadow-md">
        <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
          {blog.content}
        </p>
      </div>

      {/* Comments Section */}
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6">Comments ({comments.length})</h2>

        {/* Add Comment */}
        <div className="mb-8 pb-8 border-b">
          <h3 className="text-xl font-bold mb-4">Leave a Comment</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              value={commenterName}
              onChange={(e) => setCommenterName(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <textarea
              placeholder="Your comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows="4"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={handleAddComment}
              className="btn-primary"
            >
              Post Comment
            </button>
          </div>
        </div>

        {/* Comments List */}
        {comments.length > 0 ? (
          <div className="space-y-6">
            {comments.map((comment, index) => (
              <div key={index} className="border-b pb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    {comment.Name?.[0] || 'U'}
                  </div>
                  <div>
                    <p className="font-semibold">{comment.Name}</p>
                    <p className="text-xs text-gray-500">{comment.date}</p>
                  </div>
                </div>
                <p className="text-gray-700">{comment.Comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No comments yet. Be the first to comment!</p>
        )}
      </div>
    </div>
  );
};

export default BlogDetailsPage;
