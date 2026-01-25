import { FadeIn } from "@/components/ui/FadeIn"
import { Modal } from "@/components/ui/Modal"
import { config } from "@/config/config"
import type { IRoom, IUser } from "@rooms/shared"
import type { FC } from "react"
import { Link } from "react-router-dom"
import UserTile from "./UserTile"


interface IMembersListModalProps {
  isOpen: boolean,
  onClose: () => void,
  room: IRoom
}

export const DUMMY_MEMBERS: IUser[] = [
  {
    _id: "1",
    email: "we-won@me.com",
    fullName: "wagwan Mustapha",
    username: "hopkins",
    avatarUrl: "xx",
    bio: "the world is yours",
    isOnline: true
  },
  {
    _id: "2",
    email: "what@x.com",
    fullName: "eimaam dahir",
    username: "elon",
  },
  {
    _id: "3",
    email: "jhjhjwhat@x.com",
    fullName: "hgfjghj eimaam dahir",
    username: "ythttelon",
    "bio": "#WAGMI",
    isOnline: true
  },
  {
    _id: "4",
    email: "wfadfahat@x.com",
    fullName: "dafa eimaam dahir",
    username: "dafaelon",
  },
  {
    _id: "5",
    email: "zwhat@x.com",
    fullName: "asdf eimaam dahir",
    username: "xadfaelon",
  },
]

const ONLINE_MEMBERS = DUMMY_MEMBERS.filter((member) => member.isOnline)
const OFFLINE_MEMBERS = DUMMY_MEMBERS.filter((member) => !member.isOnline)



const MembersListModal: FC<IMembersListModalProps> = ({ isOpen, onClose, room }) => {


  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={"Members"}
      subTitle={`Viewing members in #${room?.name}`}
      footer={null}
    >
      <div className="space-y-8 md:space-y-12">

        <div className="space-y-3">
          <div className="flex gap-2 items-center">
            <h6 className="uppercase text-primary/70 text-md font-semibold">
              ONLINE
            </h6>
            <div className="w-full h-px bg-primary-light" />
          </div>
          <FadeIn className="flex flex-col gap-3">
            {
              ONLINE_MEMBERS?.map((member) =>
                <Link key={member._id} to={`${config.app.FRONTEND_URL}/${member.username}`}>

                  <UserTile user={member} showOnlineStatus />
                </Link>
              )
            }
          </FadeIn>
        </div>
        {/* offline members list */}
        <div className="space-y-3">

          <div className="flex gap-2 items-center">

            <h6 className="uppercase text-primary/70 text-md font-semibold">
              OFFLINE
            </h6>
            <div className="w-full h-px bg-primary-light" />
          </div>
          <FadeIn className="flex flex-col gap-3">
            {
              OFFLINE_MEMBERS?.map((member) =>
                                <Link key={member._id} to={`${config.app.FRONTEND_URL}/${member.username}`}>

                  <UserTile user={member} showOnlineStatus />
                </Link>
              )
            }
          </FadeIn>
        </div>
      </div>
    </Modal>
  )
}

export default MembersListModal