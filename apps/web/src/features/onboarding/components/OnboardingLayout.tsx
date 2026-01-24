import { Logo } from '@/components/ui/Logo'
import { cn } from '@/lib/utils'
import { Layout } from 'antd'
import React from 'react'
import { Outlet } from 'react-router-dom'

const OnboardingLayout: React.FC = () => {
    return (
        <Layout className={cn("flex items-center justify-center px-4 min-h-screen! font-body text-content-body")}>

            <div className='w-full fixed top-4 md:top-6 px-4 md:px-12'>
                <Logo withTitle />
            </div>
            <div className='w-full md:min-w-2xl max-w-3xl flex flex-col gap-4 justify-center h-full text-center'>
                <Outlet />
            </div>
        </Layout>
    )
}

export default OnboardingLayout