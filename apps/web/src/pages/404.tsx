import { Button } from '@/components/ui/Button'
import { FadeInItem } from '@/components/ui/FadeIn'
import { Layout } from 'antd'
import { Link } from 'react-router-dom'
import { MotionDiv } from '@/components/ui/MotionComponents'


const ErrorPage = () => {
    return (
        <Layout className="flex flex-col items-center justify-center gap-4 md:gap-6 px-2 h-screen font-body text-content-body">
            <MotionDiv
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                    duration: 0,
                    delay: 0.2,
                    ease: [0.25, 0.25, 0, 1]
                }}
            >
                <h1 className='text-[120px] md:text-[180px] font-black leading-none tracking-widest'>
                    404
                </h1>
                <p className='-mt-1 z-10 text-center tracking-wider text-base md:text-lg capitalize font-bold'>
                    page not found.
                </p>
            </MotionDiv>
            <FadeInItem>
                <p className='text-content-muted/60 italic font-normal leading-relaxed text-center tracking-wide text-base md:text-lg'>
                    the page you are looking for doesn't exist...<br />lost?
                </p>
            </FadeInItem>
            <Link to="/">
                <Button size="lg">
                    Go Home
                </Button>
            </Link>
        </Layout>
    )
}

export default ErrorPage