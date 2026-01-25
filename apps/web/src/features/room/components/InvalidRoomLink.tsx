import { Button } from '@/components/ui/Button'
import { FadeInStagger } from '@/components/ui/FadeIn'
import OnboardingLayout from '@/features/onboarding/components/OnboardingLayout'
import { cn } from '@/lib/utils'
import { Layout } from 'antd'
import { Link2Off } from 'lucide-react'
import { Link } from 'react-router-dom'
import LeaveRoomModal from './LeaveRoomModal'

const InvalidRoomLink = () => {
    return (
        <Layout className={cn("flex items-center justify-center px-4 gap-6 md:gap-8 min-h-screen! font-body text-content-body")}>

            <div className='bg-primary-light/70 p-3 rounded-lg'>
                <Link2Off />
            </div>
            <FadeInStagger>

                <h4 className='text-center tracking-wider text-base md:text-lg capitalize font-bold'>
                    This invite is no longer valid.
                </h4>
                <p className='text-content-muted/60 italic font-normal leading-relaxed text-center tracking-wide text-base md:text-lg'>
                    The link may have expired or been revoked by the room owner.
                </p>
            </FadeInStagger>
            <Link to="/">
                <Button size="lg">
                    Go to rooms
                </Button>
            </Link>
        </Layout>
    )
}

export default InvalidRoomLink