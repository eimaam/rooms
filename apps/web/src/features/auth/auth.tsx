import { Button } from '@/components/ui/Button'
import { FadeInItem, FadeInStagger } from '@/components/ui/FadeIn'
import { Logo } from '@/components/ui/Logo'
import { Layout } from 'antd'


const AuthPage = () => {
  return (
    <Layout className="flex flex-col items-center justify-center gap-8 px-4 h-screen font-body text-content-body">
      <FadeInStagger>

        <Logo />
      </FadeInStagger>
      <FadeInItem>

        <p className='font-medium text-center tracking-wide text-base md:text-xl'>
          private, real-time chat for <br />friends/small groups.
        </p>
      </FadeInItem>
      <Button variant="outline">
        Continue with Google
      </Button>
    </Layout>
  )
}

export default AuthPage