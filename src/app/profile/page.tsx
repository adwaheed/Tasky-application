import { AuroraBackground } from "@/components/aurora-background"
import ProfileForm from "@/components/ProfileForm"

const ProfilePage = () => {
  return (
    <AuroraBackground>
      <div className="min-h-screen flex items-center justify-center p-4">
        <ProfileForm />
      </div>
    </AuroraBackground>
  )
}

export default ProfilePage