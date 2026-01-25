import { useUser } from "@/features/auth/hooks/useAuth"
import { generateAvatarMeta } from "@/utils/avatar"
import type { IUser } from "@rooms/shared"
import { Avatar as AntdAvatar } from "antd"
import type { FC } from "react"



interface IUserAvatarProps {
  user?: IUser,
  showOnlineStatus?: boolean
}

const UserAvatar: FC<IUserAvatarProps> = ({ user, showOnlineStatus = false }) => {
  const currentUser = useUser()
  let userFullName = currentUser?.fullName as string
  let userAvatar = currentUser?.avatarUrl
  let isOnline = currentUser?.isOnline

  if (user) {
    userFullName = user.fullName
    userAvatar = user.avatarUrl
    isOnline = user.isOnline
  }

  if (!userAvatar) {
    const generatedAvatarInfo = generateAvatarMeta(userFullName)

    return (
      <div className="relative">
        <AntdAvatar className={`bg-[${generatedAvatarInfo.backgroundColor}]!`}>
          {generatedAvatarInfo.initials}
        </AntdAvatar>
        {(showOnlineStatus && isOnline) &&
          <div className="absolute h-2 w-2 bg-blue-500 bottom-0 rounded-full z-50 right-0" />
        }
      </div>
    )

  }

  return (
    <div className="relative">
      <AntdAvatar src={userAvatar} />
      {(showOnlineStatus && isOnline) &&
        <div className="absolute h-2 w-2 bg-blue-500 bottom-0 rounded-full z-50 right-0" />
      }
    </div>
  )
}

export default UserAvatar