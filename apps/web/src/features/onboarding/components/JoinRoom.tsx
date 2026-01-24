import { useState } from 'react'

import { Divider } from "antd"
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { DoorOpen, Link } from 'lucide-react'


const JoinRoom = () => {

    const [username, setUsername] = useState<string>("")

    return (
        <>
            <div className='mx-auto bg-primary-light p-3 rounded-md w-max'>
                <DoorOpen className='rotate-360' size={40} />
            </div>
            <div>

                <h3 className='font-semibold! text-xl md:text-2xl'>
                    Join a Room
                </h3>
                <p className='text-sm md:text-base text-content-muted'>
                    Enter an invite code or paste a link to enter
                </p>
            </div>

            <div className='mt-3'>
                <Input
                    placeholder='Invite code or link'
                    suffix={<Link size={14} className='text-content-muted' />}
                    size="lg"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>
            <Button
                disabled={!username}
                size="lg"
            >
                Join
            </Button>
            <Divider />
            <div className='mx-auto text-center'>

                <p>
                    Looking to start a group?
                </p>
                <Button variant="ghost">
                    Create a new room
                </Button>
            </div>
        </>
    )
}

export default JoinRoom