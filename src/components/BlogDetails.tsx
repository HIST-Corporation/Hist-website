import { useParams, Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
   Heart,
   MessageCircle,
   Share2,
   Twitter,
   Linkedin,
   Github,
   ArrowLeft,
   ArrowRight,
   ThumbsUp,
   Reply,
} from "lucide-react";
import { blogArticles } from "@/data/blog";
import { FormEvent, Ref, useEffect, useRef, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { getCommenterName, PostedComment, useBlogEngagement } from "@/hooks/use-blog-engagement";
import { getInitials } from "@/lib/utils";

interface AuthorCardProps {
   author: {
      name: string;
      role: string;
      avatar: string;
      bio: string;
      social: {
         twitter?: string;
         linkedin?: string;
         github?: string;
      };
   };
}

const AuthorCard = ({ author }: AuthorCardProps) => {
   return (
      <div className="border-t border-gray-200 pt-8 mt-12">
         <div className="flex items-start gap-6">
            <Avatar className="w-16 h-16">
               <AvatarImage src={author.avatar || undefined} alt={author.name} />
               <AvatarFallback className="text-lg font-bold bg-hist-blue text-white">
                  {getInitials(author.name)}
               </AvatarFallback>
            </Avatar>

            <div className="flex-1">
               <h3 className="text-xl font-bold text-gray-900 mb-1">{author.name}</h3>
               <p className="text-hist-blue font-medium text-sm mb-3">{author.role}</p>
               <p className="text-gray-600 leading-relaxed mb-4">{author.bio}</p>

               <div className="flex gap-2">
                  {author.social.twitter && (
                     <Button variant="outline" size="sm" className="rounded-full" asChild>
                        <a
                           href={`https://twitter.com/${author.social.twitter}`}
                           target="_blank"
                           rel="noopener noreferrer"
                        >
                           <Twitter className="w-4 h-4" />
                        </a>
                     </Button>
                  )}
                  {author.social.linkedin && (
                     <Button variant="outline" size="sm" className="rounded-full" asChild>
                        <a
                           href={`https://linkedin.com/in/${author.social.linkedin}`}
                           target="_blank"
                           rel="noopener noreferrer"
                        >
                           <Linkedin className="w-4 h-4" />
                        </a>
                     </Button>
                  )}
                  {author.social.github && (
                     <Button variant="outline" size="sm" className="rounded-full" asChild>
                        <a
                           href={`https://github.com/${author.social.github}`}
                           target="_blank"
                           rel="noopener noreferrer"
                        >
                           <Github className="w-4 h-4" />
                        </a>
                     </Button>
                  )}
               </div>
            </div>
         </div>
      </div>
   );
};

interface BlogComment {
   id: string;
   author: string;
   avatar: string;
   content: string;
   date: string;
   likes: number;
   replies?: BlogComment[];
}

interface CommentFormProps {
   placeholder: string;
   submitLabel: string;
   autoFocus?: boolean;
   textareaRef?: Ref<HTMLTextAreaElement>;
   onSubmit: (author: string, content: string) => void;
   onCancel?: () => void;
}

const CommentForm = ({ placeholder, submitLabel, autoFocus, textareaRef, onSubmit, onCancel }: CommentFormProps) => {
   const [name, setName] = useState(getCommenterName);
   const [content, setContent] = useState("");

   const handleSubmit = (e: FormEvent) => {
      e.preventDefault();
      if (!name.trim() || !content.trim()) return;
      onSubmit(name.trim(), content.trim());
      setContent("");
   };

   return (
      <form onSubmit={handleSubmit} className="space-y-3">
         <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            autoComplete="name"
            maxLength={60}
            required
            className="border-gray-200 focus:border-hist-blue sm:max-w-xs"
         />
         <Textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            autoFocus={autoFocus}
            maxLength={2000}
            required
            className="min-h-[100px] border-gray-200 focus:border-hist-blue"
         />
         <div className="flex justify-between items-center gap-3">
            <p className="text-xs text-gray-500">Be respectful and constructive</p>
            <div className="flex gap-2">
               {onCancel && (
                  <Button type="button" variant="ghost" onClick={onCancel}>
                     Cancel
                  </Button>
               )}
               <Button
                  type="submit"
                  disabled={!name.trim() || !content.trim()}
                  className="bg-hist-blue hover:bg-hist-blue-dark text-white"
               >
                  {submitLabel}
               </Button>
            </div>
         </div>
      </form>
   );
};

interface CommentSectionProps {
   comments: BlogComment[];
   likedComments: string[];
   textareaRef: Ref<HTMLTextAreaElement>;
   onLike: (commentId: string) => void;
   onAdd: (author: string, content: string, parentId?: string) => void;
}

const CommentSection = ({ comments, likedComments, textareaRef, onLike, onAdd }: CommentSectionProps) => {
   const [replyingTo, setReplyingTo] = useState<string | null>(null);
   const total = comments.reduce((sum, comment) => sum + 1 + (comment.replies?.length ?? 0), 0);

   // Replies are one level deep, so replying to a reply adds to the same thread.
   const renderComment = (comment: BlogComment, threadId: string) => {
      const liked = likedComments.includes(comment.id);
      const likes = comment.likes + (liked ? 1 : 0);

      return (
         <div key={comment.id} className={comment.id === threadId ? "mb-6" : "ml-10 mt-4"}>
            <div className="flex gap-4">
               <Avatar className="w-10 h-10">
                  <AvatarImage src={comment.avatar || undefined} alt={comment.author} />
                  <AvatarFallback className="bg-hist-blue text-white text-sm">
                     {getInitials(comment.author)}
                  </AvatarFallback>
               </Avatar>

               <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3 mb-1">
                     <h4 className="font-semibold text-gray-900 break-words min-w-0">{comment.author}</h4>
                     <p className="text-sm text-gray-500 shrink-0">{comment.date}</p>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-3 whitespace-pre-wrap break-words">
                     {comment.content}
                  </p>

                  <div className="flex items-center gap-4">
                     <Button
                        variant="ghost"
                        size="sm"
                        aria-pressed={liked}
                        aria-label={`Like comment by ${comment.author}`}
                        onClick={() => onLike(comment.id)}
                        className={`hover:text-hist-blue p-0 h-auto ${liked ? "text-hist-blue" : "text-gray-500"}`}
                     >
                        <ThumbsUp className={`w-4 h-4 mr-1 ${liked ? "fill-current" : ""}`} />
                        {likes > 0 ? likes : "Like"}
                     </Button>
                     <Button
                        variant="ghost"
                        size="sm"
                        aria-expanded={replyingTo === comment.id}
                        onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                        className="text-gray-500 hover:text-hist-blue p-0 h-auto"
                     >
                        <Reply className="w-4 h-4 mr-1" />
                        Reply
                     </Button>
                  </div>

                  {replyingTo === comment.id && (
                     <div className="mt-4">
                        <CommentForm
                           placeholder={`Reply to ${comment.author}...`}
                           submitLabel="Post Reply"
                           autoFocus
                           onCancel={() => setReplyingTo(null)}
                           onSubmit={(author, content) => {
                              onAdd(author, content, threadId);
                              setReplyingTo(null);
                           }}
                        />
                     </div>
                  )}
               </div>
            </div>

            {comment.replies?.map((reply) => renderComment(reply, threadId))}
         </div>
      );
   };

   return (
      <div className="border-t border-gray-200 pt-8 mt-12">
         <div className="flex items-center gap-3 mb-6">
            <h3 className="text-xl font-bold text-gray-900">Discussion</h3>
            <Badge variant="secondary" className="text-xs">
               {total} {total === 1 ? "comment" : "comments"}
            </Badge>
         </div>

         {comments.length === 0 ? (
            <div className="text-center py-8">
               <MessageCircle className="w-12 h-12 mx-auto text-gray-300 mb-3" />
               <h3 className="text-lg font-semibold text-gray-900 mb-1">No comments yet</h3>
               <p className="text-gray-500">Be the first to share your thoughts!</p>
            </div>
         ) : (
            <div className="space-y-6">{comments.map((comment) => renderComment(comment, comment.id))}</div>
         )}

         <div className="mt-8">
            <h4 className="font-semibold text-gray-900 mb-3">Join the conversation</h4>
            <CommentForm
               placeholder="Share your thoughts and insights..."
               submitLabel="Post Comment"
               textareaRef={textareaRef}
               onSubmit={(author, content) => onAdd(author, content)}
            />
         </div>
      </div>
   );
};

const toBlogComment = (posted: PostedComment): BlogComment => ({
   id: posted.id,
   author: posted.author,
   avatar: "",
   content: posted.content,
   date: formatDistanceToNow(new Date(posted.createdAt), { addSuffix: true }),
   likes: 0,
});

const mergeComments = (original: BlogComment[], posted: PostedComment[]): BlogComment[] =>
   [...original, ...posted.filter((c) => !c.parentId).map(toBlogComment)].map((comment) => ({
      ...comment,
      replies: [
         ...(comment.replies ?? []),
         ...posted.filter((c) => c.parentId === comment.id).map(toBlogComment),
      ],
   }));

const BlogDetails = () => {
   const { id } = useParams<{ id: string }>();
   const article = blogArticles.find((article) => article.id === id);
   const { liked, likedComments, posted, toggleLike, toggleCommentLike, addComment } = useBlogEngagement(id ?? "");
   const commentRef = useRef<HTMLTextAreaElement>(null);
   useEffect(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
   }, [id]);

   if (!article) {
      return (
         <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <Card className="max-w-md">
               <CardContent className="p-8 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-hist-blue rounded-full flex items-center justify-center">
                     <span className="text-white text-xl font-bold">!</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">Article Not Found</h2>
                  <p className="text-gray-600 mb-5">
                     The article you're looking for doesn't exist or may have been removed.
                  </p>
                  <Button asChild className="bg-hist-blue hover:bg-hist-blue-dark text-white">
                     <Link to="/blog">Back to Blog</Link>
                  </Button>
               </CardContent>
            </Card>
         </div>
      );
   }

   const currentIndex = blogArticles.findIndex((a) => a.id === id);
   const nextArticle = blogArticles[(currentIndex + 1) % blogArticles.length];
   const prevArticle = blogArticles[(currentIndex - 1 + blogArticles.length) % blogArticles.length];

   const focusCommentBox = () => {
      commentRef.current?.focus({ preventScroll: true });
      commentRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
   };

   const shareArticle = async () => {
      const url = window.location.href;
      try {
         if (navigator.share) {
            await navigator.share({ title: article.title, url });
         } else {
            await navigator.clipboard.writeText(url);
            toast.success("Link copied");
         }
      } catch (error) {
         // Closing the share sheet is not a failure.
         if (error instanceof DOMException && error.name === "AbortError") return;
         toast.error("Could not share this article. Copy the link from the address bar instead.");
      }
   };

   return (
      <div className="bg-white font-poppins text-gray-800">
         {/* Main Content */}
         <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            {/* Back to blog link */}
            <div className="mb-6">
               <Link to="/blog" className="text-hist-blue hover:underline inline-flex items-center text-sm">
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back to blog
               </Link>
            </div>

            {/* Article Header */}
            <header className="mb-10">
               <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <time>{article.date}</time>
                  <Separator orientation="vertical" className="h-4" />
                  <span>{article.readTime}</span>
               </div>

               <h1 className="text-[36px] font-bold text-gray-900 leading-tight mb-6">
                  {article.title}
               </h1>

               <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                     <AvatarImage src={article.author.avatar || undefined} alt={article.author.name} />
                     <AvatarFallback className="bg-hist-blue text-white text-sm">
                        {getInitials(article.author.name)}
                     </AvatarFallback>
                  </Avatar>
                  <div>
                     <p className="font-medium text-gray-800">{article.author.name}</p>
                     <p className="text-sm text-gray-500">{article.author.role}</p>
                  </div>
               </div>
            </header>

         </div>

         {/* Featured image: full width of the page */}
         <div className="mb-12 w-full overflow-hidden bg-hist-blue-50">
            <img
               src={article.image || "/placeholder.svg"}
               alt={article.title}
               className="block h-[clamp(240px,45vw,600px)] w-full object-cover"
            />
         </div>

         <div className="max-w-5xl mx-auto px-4 pb-8 sm:px-6 lg:px-8">

            {/* Article Content */}
            <div className="prose prose-xl max-w-none prose-headings:text-[38px] prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-hist-blue prose-strong:text-gray-900 mb-14">
               <div dangerouslySetInnerHTML={{ __html: article.content }} />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-10">
               {article.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="rounded-full px-3 py-1 text-sm">
                     #{tag}
                  </Badge>
               ))}
            </div>

            {/* Article Actions */}
            <div className="flex items-center justify-between mb-14 pb-8 border-b border-gray-200">
               <div className="flex items-center gap-3">
                  <Button
                     variant="outline"
                     size="sm"
                     aria-pressed={liked}
                     onClick={toggleLike}
                     className={`rounded-full ${liked ? "text-red-500 border-red-200 hover:text-red-600" : ""}`}
                  >
                     <Heart className={`w-4 h-4 mr-2 ${liked ? "fill-current" : ""}`} />
                     {liked ? "Liked" : "Like"}
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full" onClick={focusCommentBox}>
                     <MessageCircle className="w-4 h-4 mr-2" />
                     Comment
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full" onClick={shareArticle}>
                     <Share2 className="w-4 h-4 mr-2" />
                     Share
                  </Button>
               </div>
            </div>

            {/* Author Card */}
            <AuthorCard author={article.author} />

            {/* Comments */}
            <CommentSection
               key={article.id}
               comments={mergeComments(article.comments, posted)}
               likedComments={likedComments}
               textareaRef={commentRef}
               onLike={toggleCommentLike}
               onAdd={addComment}
            />

            {/* Navigation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12 mt-12 border-t border-gray-200">
               {prevArticle && (
                  <Link to={`/blog/${prevArticle.id}`} className="group">
                     <div className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-hist-blue transition-colors">
                        <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-hist-blue" />
                        <div>
                           <p className="text-xs text-gray-500 mb-1">Previous article</p>
                           <h3 className="font-medium text-gray-900 group-hover:text-hist-blue transition-colors line-clamp-2">
                              {prevArticle.title}
                           </h3>
                        </div>
                     </div>
                  </Link>
               )}

               {nextArticle && (
                  <Link to={`/blog/${nextArticle.id}`} className="group">
                     <div className="flex items-center justify-end gap-3 p-4 rounded-lg border border-gray-200 hover:border-hist-blue transition-colors">
                        <div className="text-right">
                           <p className="text-xs text-gray-500 mb-1">Next article</p>
                           <h3 className="font-medium text-gray-900 group-hover:text-hist-blue transition-colors line-clamp-2">
                              {nextArticle.title}
                           </h3>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-hist-blue" />
                     </div>
                  </Link>
               )}
            </div>
         </div>
      </div>
   );
};

export default BlogDetails;