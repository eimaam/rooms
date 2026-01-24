import { useState } from 'react'

import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'


const UsernameStep = () => {

    const [username, setUsername] = useState<string>("")

    return (
        <>
            <h3 className='font-semibold! text-xl md:text-2xl'>
                Choose your username
            </h3>
            <div>
                <Input placeholder='e.g doritos'
                    size="lg"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <p className='text-xs mt-2 text-content-muted'>
                    This is a one-time section.
                </p>
            </div>
            <Button
                disabled={!username}
                size="lg"
            >
                Continue
            </Button>

        </>
    )
}

export default UsernameStep