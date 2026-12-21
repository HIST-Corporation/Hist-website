import { useState } from "react";

export interface PostedComment {
   id: string;
   /** Id of the top-level comment this replies to; null for a top-level comment. */
   parentId: string | null;
   author: string;
   content: string;
   createdAt: string;
}

interface Engagement {
   liked: boolean;
   likedComments: string[];
   posted: PostedComment[];
}

// There is no backend yet, so likes and comments live in this browser only.
// To share them between visitors, replace readStore/writeStore with API calls.
const STORAGE_KEY = "hist-blog-engagement";
const NAME_KEY = "hist-blog-commenter-name";
const EMPTY: Engagement = { liked: false, likedComments: [], posted: [] };

const readItem = (key: string) => {
   try {
      return localStorage.getItem(key);
   } catch {
      return null;
   }
};

const writeItem = (key: string, value: string) => {
   try {
      localStorage.setItem(key, value);
   } catch {
      // Storage is blocked or full: the change still applies until the page is closed.
   }
};

const readStore = (): Record<string, Engagement> => {
   try {
      const parsed = JSON.parse(readItem(STORAGE_KEY) ?? "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
   } catch {
      return {};
   }
};

const writeStore = (store: Record<string, Engagement>) => writeItem(STORAGE_KEY, JSON.stringify(store));

export const getCommenterName = () => readItem(NAME_KEY) ?? "";

export const useBlogEngagement = (articleId: string) => {
   const [store, setStore] = useState(readStore);
   const engagement: Engagement = { ...EMPTY, ...store[articleId] };

   const update = (change: Partial<Engagement>) => {
      const next = { ...store, [articleId]: { ...engagement, ...change } };
      setStore(next);
      writeStore(next);
   };

   const toggleLike = () => update({ liked: !engagement.liked });

   const toggleCommentLike = (commentId: string) =>
      update({
         likedComments: engagement.likedComments.includes(commentId)
            ? engagement.likedComments.filter((id) => id !== commentId)
            : [...engagement.likedComments, commentId],
      });

   const addComment = (author: string, content: string, parentId: string | null = null) => {
      const createdAt = new Date().toISOString();
      const id = `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      update({ posted: [...engagement.posted, { id, parentId, author, content, createdAt }] });
      writeItem(NAME_KEY, author);
   };

   return { ...engagement, toggleLike, toggleCommentLike, addComment };
};
