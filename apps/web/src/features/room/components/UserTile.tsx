import { Button } from '@/components/ui/Button'
import { FadeInItem, FadeInStagger } from '@/components/ui/FadeIn'
import UserAvatar from '@/components/ui/UserAvatar'
import type { IUser } from '@rooms/shared'
import type { FC } from 'react'


interface IUserTileProps {
    user: IUser,
    showOnlineStatus?: boolean
    actionButton?: {
        text: string
        handleAction: () => void
    }
}

const UserTile: FC<IUserTileProps> = ({ user, showOnlineStatus, actionButton }) => {
    return (
        <div className='flex items-center gap-3 justify-between'>

        <FadeInItem className="group flex items-center justify-start transition-all border-content-muted/50! gap-3 cursor-pointer py-1.5">
            <UserAvatar showOnlineStatus={showOnlineStatus} user={user} />
            <div>
                <h6 className="transition-all group-hover:border-b w-max font-medium text-sm">
                    @{user.username}
                </h6>
                {
                    user.bio &&
                    <p className="max-w-[300px] text-xs text-content-muted">
                        {user.bio}
                    </p>
                }
            </div>
        </FadeInItem>
        {
actionButton &&
            <Button size="sm" onClick={actionButton.handleAction}>
            {actionButton.text}
        </Button>
        }
                </div>
    )
}

export default UserTile