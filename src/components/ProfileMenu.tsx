"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { LogOutIcon, UserIcon } from "lucide-react"
import { useAuth } from "@/lib/hooks/useAuth"

const ProfileMenu = () => {
    const router = useRouter();
    const { user, handleLogout } = useAuth();
  return (
    
    <DropdownMenu >
        <DropdownMenuTrigger>
        <div className="p-[2px] rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 inline-block cursor-pointer">
  <Avatar className="w-9 h-9 rounded-full bg-white dark:bg-zinc-900">
    <AvatarImage
      src={
        user?.image ||
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
      }
      alt={user?.name || "User"}
    />
    <AvatarFallback>{user?.name?.charAt(0) || "U"}</AvatarFallback>
  </Avatar>
</div>

        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem className="cursor-pointer" onClick={() => router.push("/profile")}>
                <UserIcon className="w-4 h-4 mr-2" />
                <h1>Profile</h1>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
                <LogOutIcon className="w-4 h-4 mr-2" />
                <h1>Logout</h1>
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>  
    
  )
}

export default ProfileMenu