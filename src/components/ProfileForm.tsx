"use client"
import { useState, useEffect } from "react"
import { useAuth } from "@/lib/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useUpdateProfileMutation, useGetProfileQuery } from "@/lib/services/api"
import { toast } from "sonner"
import { Loader2, Camera } from "lucide-react"
import { useRouter } from "next/navigation"

const ProfileForm = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  const { refetch } = useGetProfileQuery();

  const [name, setName] = useState(user?.name || "");
  const [nameError, setNameError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Debounced name validation
  useEffect(() => {
    const timer = setTimeout(() => {
      if (name.length > 0 && name.length < 3) {
        setNameError("Name must be at least 3 characters long");
      } else {
        setNameError(null);
      }
    }, 500); // 500ms delay

    return () => clearTimeout(timer);
  }, [name]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error("Image size should be less than 5MB");
        return;
      }
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload an image file");
        return;
      }
      setImageFile(file);
      // Create local preview URL without uploading
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const formData = new FormData();
      if (name !== user?.name) {
        formData.append("name", name);
      }
      if (imageFile) {
        formData.append("image", imageFile);
      }

      // Only make the API call if there are changes
      if (formData.has("name") || formData.has("image")) {
        await updateProfile(formData).unwrap();
        await refetch(); // Refresh user data
        toast.success("Profile updated successfully!");
        if (previewUrl) {
          URL.revokeObjectURL(previewUrl);
          setPreviewUrl(null);
        }
        setImageFile(null);
        // Redirect to dashboard after successful update
        router.push("/dashboard");
      }
    } catch (error) {
      const err = error as { data?: { message?: string } };
      toast.error(err.data?.message || "Failed to update profile");
    }
  };

    return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="relative max-w-md space-y-8 border rounded-2xl bg-white dark:bg-zinc-900 p-6 shadow-xl md:w-[400px]">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">
            <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
              Profile Settings
            </span>
          </h1>
          <p className="text-muted-foreground">
            Update your profile information
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <Avatar className="w-24 h-24">
                <AvatarImage 
                  src={previewUrl || user?.image || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"} 
                  alt="Profile" 
                />
                <AvatarFallback>{user?.name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
              <label 
                htmlFor="image-upload" 
                className="absolute bottom-0 right-0 p-1 bg-primary rounded-full cursor-pointer hover:opacity-90 transition-opacity"
              >
                <Camera className="w-4 h-4 text-white" />
              </label>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
            <div className="w-full space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-muted-foreground">
                Name
              </label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full"
                required
              />
              {nameError && (
                <p className="text-sm text-red-500">{nameError}</p>
              )}
            </div>
            <div className="w-full space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Email
              </label>
              <Input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full bg-muted"
              />
              <p className="text-xs text-muted-foreground">
                Email cannot be changed
              </p>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={isUpdating || (!imageFile && name === user?.name) || name.length < 3}
          >
            {isUpdating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ProfileForm;