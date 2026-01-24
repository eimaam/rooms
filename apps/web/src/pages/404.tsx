import { Button } from '@/components/ui/Button'
import { FadeInItem, FadeInStagger } from '@/components/ui/FadeIn'
import { Layout } from 'antd'
import { Link } from 'react-router-dom'
import { Typography } from "antd"
import { MotionDiv } from '@/components/ui/MotionComponents'

const { Title } = Typography

const ErrorPage = () => {
    return (
        <Layout className="flex flex-col items-center justify-center gap-8 px-4 h-screen font-body text-content-body">
            <MotionDiv
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{
                    duration: 0,
                    delay: 1,
                    ease: [0.25, 0.25, 0, 1]
                }}
            >
                <h1 className='text-5xl! md:text-6xl! font-black tracking-widest'>
                    404
                </h1>

            </MotionDiv>
            <FadeInItem>
                <p className='italic font-medium text-center tracking-wide text-base md:text-xl'>
                    the page you are looking for doesn't exist...
                    <br /> lost? 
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