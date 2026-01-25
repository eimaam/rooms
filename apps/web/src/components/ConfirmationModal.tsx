import { Modal } from "@/components/ui/Modal"
import { cn } from "@/lib/utils"
import { type LucideIcon } from "lucide-react"
import type { FC, ReactNode } from "react"

interface IConfirmationModalProps {
    icon?: LucideIcon
    title: string | ReactNode
    notes?: string | ReactNode
    handleOk?: () => void
    handleCancel?: () => void
    okText?: string | ReactNode
    cancelText?: string | ReactNode
    showCloseButton?: boolean
    closable?: boolean
    children?: ReactNode
    className?: string
    isOpen: boolean
}

const ConfirmationModal: FC<IConfirmationModalProps> = ({ isOpen, children, className, icon: Icon, title, notes, handleOk, handleCancel, okText, cancelText, showCloseButton, closable }) => {
    return (
        <Modal
            okText={okText}
            onConfirm={handleOk}
            cancelText={cancelText}
            onClose={handleCancel || (() => { })}
            isOpen={isOpen}
            className={cn("text-center", className)}
            maskClosable={closable}
            showCloseButton={showCloseButton}
        >
            {
                Icon &&
                <div className="mx-auto mb-3 bg-primary-light w-max p-3 rounded-lg">
                    <Icon className="font-bold" />
                </div>
            }
            <div>
                <h5 className="text-base mt-4 md:text-lg font-semibold">
                    {title}
                </h5>
                {
                    notes &&
                    <p className=" text-content-muted/80">
                        {notes}
                    </p>
                }
                {children}
            </div>
        </Modal>
    )
}

export default ConfirmationModal