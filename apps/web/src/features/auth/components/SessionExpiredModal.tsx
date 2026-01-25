import ConfirmationModal from "@/components/ConfirmationModal"
import { UserLock } from "lucide-react"
import { useNavigate } from "react-router-dom"

const SessionExpiredModal = () => {

    const navigate = useNavigate()

    const handleOk = () => {
        console.log("triggered")
        return navigate("/")
    }

    return (
        <ConfirmationModal
            icon={UserLock}
            title="Session expired."
            notes="please sign in to continue"
            okText="Sign in"
            handleOk={handleOk}
            isOpen={true}
            closable={false}
            showCloseButton={false}
            className="text-center"
        />
    )
}

export default SessionExpiredModal