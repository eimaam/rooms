import { useUser } from "@/features/auth/hooks/useAuth"
import { generateAvatarMeta } from "@/utils/avatar"
import { Avatar as AntdAvatar } from "antd"


const UserAvatar = () => {
  const user = useUser()
  const userFullName = user?.fullName as string
  const userAvatar = user?.avatarUrl

  if (!userAvatar) {
    return <AntdAvatar>
      {generateAvatarMeta(userFullName).initials}
    </AntdAvatar>
  }

  return (
    <AntdAvatar src={userAvatar} />
  )
}

export default UserAvatar