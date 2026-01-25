import ConfirmationModal from "@/components/ConfirmationModal"
import { TrashIcon, UserLock } from "lucide-react"
import type { FC } from "react"
import { useNavigate } from "react-router-dom"

interface IDeleteRoomModalProps {
    isOpen: boolean
    onClose: () => void
}

const DeleteRoomModal: FC<IDeleteRoomModalProps> = ({ isOpen, onClose }) => {

    const navigate = useNavigate()

    const handleOk = () => {
        return navigate("/")
    }

    return (
        <ConfirmationModal
            icon={TrashIcon}
            title="Delete Room"
            notes="This action is permanent. All messages and presence data for this room will be removed for all members."
            okText="Delete Room"
            cancelText="Cancel"
            isOpen={isOpen}
            handleOk={handleOk}
            handleCancel={onClose}
            closable={true}
            className="text-center"
            showCloseButton={true}
        />
    )
}

export default DeleteRoomModal