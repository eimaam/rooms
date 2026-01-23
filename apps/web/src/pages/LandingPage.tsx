import Nav from '@/components/landing/nav';
import Hero from '@/components/landing/hero';
import Philosophy from '@/components/landing/philosophy';
import Features from '@/components/landing/features';
import Cta from '@/components/landing/cta';
import { Layout } from 'antd';
import Footer from '@/components/landing/footer';

export function LandingPage() {
    return (
        <Layout className="px-4 min-h-screen bg-surface-base font-body text-content-body">
            <Nav />
            <Hero />
            <Philosophy />
            <Features />
            <Cta />
            <Footer />
        </Layout>
    );
}
