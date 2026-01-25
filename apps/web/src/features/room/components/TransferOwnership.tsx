import { FadeIn } from "@/components/ui/FadeIn"
import { Modal } from "@/components/ui/Modal"
import { config } from "@/config/config"
import type { IRoom } from "@rooms/shared"
import type { FC } from "react"
import { Link } from "react-router-dom"
import UserTile from "./UserTile"
import { DUMMY_MEMBERS } from "./MembersListModal"


interface ITransferOwnershipProps {
    isOpen: boolean,
    onClose: () => void,
    room: IRoom,
    handleTransfer: (_id: string) => void
}


const TransferOwnershipModal: FC<ITransferOwnershipProps> = ({ isOpen, onClose, room, handleTransfer }) => {


    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={"Transfer Membership"}
            subTitle={`As the owner, you must transfer ownership to another member or delete the room before leaving`}
            okText="Delete Room"
            onOk={() => { }}
        >
            <div className="space-y-8 md:space-y-12">


                <FadeIn className="flex flex-col gap-3">
                    {
                        DUMMY_MEMBERS?.map((member) =>
                            <Link key={member._id} to={`${config.app.FRONTEND_URL}/${member.username}`}>
                                <UserTile user={member} showOnlineStatus actionButton={
                                    {
                                        text: "Transfer",
                                        handleAction: () => handleTransfer(member._id)
                                    }
                                } />
                            </Link>
                        )
                    }
                </FadeIn>

            </div>
        </Modal>
    )
}

export default TransferOwnershipModal