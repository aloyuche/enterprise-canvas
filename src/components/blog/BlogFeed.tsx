import React from 'react';
import { 
  MessageSquare, 
  ThumbsUp, 
  Share2, 
  Clock, 
  Bookmark,
  TrendingUp,
  Tag
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/store/useStore';

export const BlogFeed: React.FC = () => {
  const { posts } = useStore();

  return (
    <div className="p-8 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Company Blog</h1>
          <Button className="bg-blue-600 hover:bg-blue-700">Create Post</Button>
        </div>

        {posts.map((post) => (
          <article key={post.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            {post.imageUrl && (
              <div className="aspect-video w-full overflow-hidden">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">
                  {post.category}
                </Badge>
                <span className="text-slate-400 text-xs flex items-center gap-1">
                  <Clock size={12} />
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold mb-3 hover:text-blue-600 transition-colors cursor-pointer leading-tight">
                {post.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3">
                {post.content}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>{post.authorName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{post.authorName}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-500">
                  <button className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                    <ThumbsUp size={18} />
                    <span className="text-xs">24</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                    <MessageSquare size={18} />
                    <span className="text-xs">12</span>
                  </button>
                  <button className="hover:text-blue-600 transition-colors">
                    <Bookmark size={18} />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <aside className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-600" />
              Trending Topics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {['AI Integration', 'Remote Work', 'Productivity', 'Culture', 'Engineering'].map(tag => (
              <button key={tag} className="flex items-center justify-between w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors group">
                <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-600">#{tag}</span>
                <Badge variant="secondary" className="text-[10px]">24 posts</Badge>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-blue-600 text-white border-none">
          <CardContent className="pt-6">
            <h3 className="font-bold text-lg mb-2">Write for the Hub</h3>
            <p className="text-blue-100 text-sm mb-4">Share your knowledge with the entire organization and build your internal brand.</p>
            <Button variant="secondary" className="w-full bg-white text-blue-600 hover:bg-blue-50 border-none">
              Start Writing
            </Button>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
};