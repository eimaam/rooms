import { Form, FormItem, FormLabel } from '@/components/ui/Form';
import { Input } from '@/components/ui/Input';
import type { FC } from 'react';

import { MotionDiv } from '@/components/ui/MotionComponents';
import { Modal } from '@/components/ui/Modal';
import { Settings } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ICreateRoomModalProps {
    isOpen: boolean,
    onClose: () => void
    handleCreate: () => void;
}

export const CreateRoomModal: FC<ICreateRoomModalProps> = ({ isOpen, onClose, handleCreate }) => {

    const [form] = Form.useForm()

    return (
        <Modal isOpen={isOpen} onClose={onClose}
            title="Create New Room"
            okText="Create Room"
            cancelText="Cancel"
            onOk={form.submit}
        >
            <Form
                form={form}
                onFinish={handleCreate}
                layout="vertical"
                className="flex flex-col"
            >
                <MotionDiv>
                    <FormItem>
                        <FormLabel>
                            Room Name
                        </FormLabel>

                        <Input
                            placeholder='e.g December Party Prep'
                        />
                    </FormItem>
                </MotionDiv>
                <MotionDiv>
                    <Button variant="ghost" className="flex gap-2 items-center">
                        <Settings size={16} className='text-content-muted' /> <span className='text-sm'>
                            Advanced Settings
                        </span>
                    </Button>
                </MotionDiv>
            </Form>
        </Modal>
    )
}

export default CreateRoomModal