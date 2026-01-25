import { Button } from '@/components/ui/Button';
import chatMockup from "@/assets/images/chat-mockup.png"
import { Typography } from 'antd';
import { FadeIn, FadeInItem, FadeInStagger } from '@/components/ui/FadeIn';
import { Link } from 'react-router-dom';
import { useIsAuth } from '@/features/auth/hooks/useAuth';

const { Title } = Typography;

const Hero = () => {

    const isAuthenticated = useIsAuth()

    return (
        <section className="flex flex-col items-center">
            <FadeInStagger className='mt-12 flex flex-col items-center text-center gap-4 bg-transparent!'>
                <FadeInItem>
                    <div className="w-max mx-auto mb-6 px-3 py-1 bg-primary-light rounded-full text-xs font-medium text-content-muted tracking-wide uppercase">
                        Private by default
                    </div>
                </FadeInItem>
                <FadeInItem>
                    <Title level={1} className="font-display! text-content-heading! text-5xl! md:text-7xl! mb-3! font-normal! tracking-tight max-w-4xl leading-[1.1]">
                        Private, real-time chat<br />
                        for friends/small groups.
                    </Title>
                </FadeInItem>

                <FadeInItem>
                    <p className="text-content-body text-lg md:text-xl max-w-2xl leading-relaxed mb-10 block opacity-90">
                        A calm space for communication. No public feeds, no algorithmic
                        noise, no performance metrics. Just you and the people who matter.
                    </p>
                </FadeInItem>
                <FadeInItem>
                    <div className="flex gap-4 mb-24">
                        <Button size="lg" >
                            Request an invite
                        </Button>
                        {
isAuthenticated ?
                            <Link to="rooms">
                        <Button size="lg" variant="secondary">
                            Go to Rooms
                        </Button>
                        </Link>
                        :
                            <Link to="auth">
                        <Button size="lg" variant="secondary">
                            Sign In
                        </Button>
                        </Link>
                        }
                    </div>
                </FadeInItem>
            </FadeInStagger>
            <FadeIn delay={0.4} duration={0.8} yOffset={40} className="w-full max-w-5xl mx-auto bg-surface-bubbles aspect-video rounded-xl overflow-hidden shadow-sm flex items-center justify-center">
                <img src={chatMockup} alt="rooms chat mockup" className='w-full h-full bg-cover' />
            </FadeIn>
        </section>
    )
}

export default Hero;
