'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Loader2, Pencil, Trash } from 'lucide-react';

interface Post {
  _id: string;
  title: string;
  content: string;
  author: {
    _id: string;
    name: string;
  };
  category: {
    name: string;
  };
  publishedDate: string;
}

export default function PostPage() {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const { slug } = params;

  useEffect(() => {
    if (slug) {
      const fetchPost = async () => {
        try {
          setLoading(true);
          const response = await fetch(`/api/posts/${slug}`);
          if (response.ok) {
            const data = await response.json();
            setPost(data.post);
          } else {
            setPost(null);
          }
        } catch (error) {
          console.error('Error fetching post:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchPost();
    }
  }, [slug]);

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this post?')) {
      try {
        const response = await fetch(`/api/posts/${slug}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          router.push('/');
        }
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600 dark:text-gray-400">Loading post...</span>
      </div>
    );
  }

  if (!post) {
    return <div className="text-center py-12 text-gray-900 dark:text-white">Post not found</div>;
  }

  const isAuthor = session?.user?.id === post.author._id;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card className="bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">{post.title}</CardTitle>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            <span>By {post.author.name}</span>
            <span className="mx-2">|</span>
            <span>{new Date(post.publishedDate).toLocaleDateString()}</span>
            <span className="mx-2">|</span>
            <span>{post.category.name}</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
          {isAuthor && (
            <div className="flex justify-end mt-8">
              <Button variant="outline" onClick={() => router.push(`/dashboard/edit-post/${slug}`)}>
                <Pencil className="mr-2 h-4 w-4" /> Edit
              </Button>
              <Button variant="destructive" className="ml-4" onClick={handleDelete}>
                <Trash className="mr-2 h-4 w-4" /> Delete
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
