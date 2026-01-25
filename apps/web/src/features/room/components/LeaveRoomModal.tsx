import ConfirmationModal from "@/components/ConfirmationModal"
import { TrashIcon, UserLock } from "lucide-react"
import type { FC } from "react"
import { useNavigate } from "react-router-dom"

interface IDeleteRoomModalProps {
    isOpen: boolean
    onClose: () => void
}

const LeaveRoomModal: FC<IDeleteRoomModalProps> = ({ isOpen, onClose }) => {

    const navigate = useNavigate()

    const handleOk = () => {
        return navigate("/")
    }

    return (
        <ConfirmationModal
            icon={TrashIcon}
            title="Leave Room?"
            notes="You will lose access to this conversation. You will need a new invite to rejoin."
            okText="Leave"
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

export default LeaveRoomModal