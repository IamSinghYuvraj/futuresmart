
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '../../../../lib/mongodb';
import BlogPost from '../../../../models/BlogPost';
import { getServerSession } from "next-auth/next"
import { authOptions } from "../../../../lib/auth";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();

    const { title, content, categoryId } = await request.json();

    if (!title || !content || !categoryId) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    const post = await BlogPost.create({
      title,
      slug,
      content,
      author: session.user.id,
      category: categoryId,
    });

    return NextResponse.json({ message: 'Post created successfully', post }, { status: 201 });
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
