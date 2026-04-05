"use client";

import React, { useState, useEffect } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Plus,
  Trash2, 
  Eye, 
  EyeOff,
  MoveUp,
  MoveDown,
  ExternalLink
} from "lucide-react";
import { Instagram } from "@/components/shared/Icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import { 
  useGetInstagramPostsQuery, 
  useCreateInstagramPostMutation, 
  useUpdateInstagramPostMutation, 
  useDeleteInstagramPostMutation 
} from "@/lib/redux/api";
import { toast } from "sonner";

export default function MasterInstagramPage() {
  const { data: posts = [], isLoading } = useGetInstagramPostsQuery();
  const [createPost] = useCreateInstagramPostMutation();
  const [updatePost] = useUpdateInstagramPostMutation();
  const [deletePostHook] = useDeleteInstagramPostMutation();
  
  const [newUrl, setNewUrl] = useState("");

  const addPost = async () => {
    if (!newUrl) return;
    try {
      await createPost({
        postUrl: newUrl,
        imagePreview: "https://images.unsplash.com/photo-1611262588024-d12430b98920?q=80&w=400&auto=format&fit=crop",
        isVisible: true,
        sortOrder: posts.length
      }).unwrap();
      setNewUrl("");
      toast.success("Post added successfully");
    } catch (error) {
      toast.error("Failed to add post");
    }
  };

  const toggleVisibility = async (id: string, currentStatus: boolean) => {
    try {
      await updatePost({ id, data: { isVisible: !currentStatus } }).unwrap();
      toast.success("Visibility updated");
    } catch (error) {
      toast.error("Failed to update visibility");
    }
  };

  const deletePost = async (id: string) => {
    try {
      await deletePostHook(id).unwrap();
      toast.success("Post deleted");
    } catch (error) {
      toast.error("Failed to delete post");
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="master" />
      
      <main className="flex-grow p-8 md:p-12 space-y-12">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
             <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Instagram Feed</h1>
             <p className="text-brand-text/50 font-medium">Manage the curated Instagram posts displayed on your home page.</p>
          </div>
        </header>

        {/* Add New Post */}
        <Card className="rounded-[32px] border-none bg-white shadow-xl shadow-brand-maroon/5 p-8">
           <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                 <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-maroon/30" />
                 <Input 
                   placeholder="Paste Instagram Post URL here..." 
                   className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 font-medium"
                   value={newUrl}
                   onChange={(e) => setNewUrl(e.target.value)}
                 />
              </div>
              <Button 
                onClick={addPost}
                className="bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl h-14 px-8 font-bold flex gap-2"
              >
                 <Plus className="w-5 h-5" />
                 Add to Feed
              </Button>
           </div>
        </Card>

        {/* Feed Grid */}
        {isLoading ? (
          <div className="text-center py-20 font-black text-brand-maroon/20 uppercase tracking-widest">Loading posts...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
             {posts.map((post, index) => (
               <Card key={post.id} className="rounded-[40px] shadow-2xl shadow-brand-maroon/5 border-none bg-white overflow-hidden group">
                 <div className="relative h-64">
                   <Image src={post.imagePreview || post.preview || "https://images.unsplash.com/photo-1611262588024-d12430b98920?q=80&w=400&auto=format&fit=crop"} alt="Instagram Preview" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                   {!post.isVisible && (
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                         <EyeOff className="w-12 h-12 text-white/50" />
                      </div>
                   )}
                   <div className="absolute top-4 right-4 flex gap-2">
                      <Button 
                        variant="secondary" 
                        size="icon" 
                        onClick={() => toggleVisibility(post.id, post.isVisible)}
                        className="rounded-full bg-white/90 shadow-lg hover:bg-white"
                      >
                         {post.isVisible ? <Eye className="w-4 h-4 text-brand-maroon" /> : <EyeOff className="w-4 h-4 text-brand-maroon" />}
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="icon" 
                        onClick={() => deletePost(post.id)}
                        className="rounded-full shadow-lg"
                      >
                         <Trash2 className="w-4 h-4" />
                      </Button>
                   </div>
                 </div>
                 <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                       <p className="text-[10px] font-black text-brand-text/30 uppercase tracking-[0.2em]">Post #{index + 1}</p>
                       <div className="flex gap-2">
                          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-brand-maroon/20 hover:text-brand-maroon"><MoveUp className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-brand-maroon/20 hover:text-brand-maroon"><MoveDown className="w-4 h-4" /></Button>
                       </div>
                    </div>
                    <a 
                      href={post.postUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-bold text-brand-maroon hover:text-brand-orange transition-colors"
                    >
                       <Instagram className="w-4 h-4" />
                       {post.postUrl.split('/p/')[1]?.substring(0, 10)}...
                       <ExternalLink className="w-3 h-3" />
                    </a>
                 </CardContent>
               </Card>
             ))}
          </div>
        )}
      </main>
    </div>
  );
}
