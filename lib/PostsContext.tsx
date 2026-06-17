"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { addPost, getPosts, type NewPost, type Post } from "./posts";

type PostsContextValue = {
  posts: Post[];
  loading: boolean;
  /** 새 글을 저장하고 목록을 즉시 갱신한다. 생성된 글을 반환. */
  createPost: (input: NewPost) => Promise<Post>;
};

const PostsContext = createContext<PostsContextValue | null>(null);

export function PostsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // 마운트 시 localStorage에서 hydrate
  useEffect(() => {
    let active = true;
    getPosts().then((data) => {
      if (active) {
        setPosts(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const createPost = useCallback(async (input: NewPost) => {
    const post = await addPost(input);
    // 최신 글을 맨 앞에 추가 (목록은 최신순)
    setPosts((prev) => [post, ...prev]);
    return post;
  }, []);

  return (
    <PostsContext.Provider value={{ posts, loading, createPost }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts(): PostsContextValue {
  const ctx = useContext(PostsContext);
  if (ctx === null) {
    throw new Error("usePosts must be used within a PostsProvider");
  }
  return ctx;
}
