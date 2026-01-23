import { Bubbles, CheckCheck, SquareUser, Users, type LucideIcon } from "lucide-react";
import { Card } from "../ui/Card";
import { FadeIn, FadeInItem, FadeInStagger } from "../ui/FadeIn";
import { Typography } from "antd";

const { Title } = Typography;


interface IFeatureProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

const FEATURES_DATA: IFeatureProps[] = [
    {
        title: "Trustworthy Presence",
        description: "Real human status without the pressure to be \"always on\". Calm and clear.",
        icon: SquareUser
    },
    {
        title: "Reliable Delivery",
        description: "Our core protocol guarantees delivery and sync across all your devices instantly.",
        icon: CheckCheck
    },
    {
        title: "Small by design",
        description: "Optimized for groups of 2 to 20. No enterprise bloat or public channel noise.",
        icon: Users
    },
    {
        title: "Calm interface",
        description: "A focus on typography and whitespace. Designed to be ignored when you are busy.",
        icon: Bubbles
    }
]

const FeatureCard = ({ icon: Icon, title, description }: IFeatureProps) => {
    return <Card className="w-full h-full">
        <div className="w-10 h-10 bg-secondary mb-4 p-2 rouned-xl flex items-center justify-center">

            <Icon size={20} />
        </div>
        <div className="space-y-3">
            <h4 className="text-base font-medium">
                {title}
            </h4>
            <p className="text-md text-content-muted">
                {description}
            </p>
        </div>
    </Card>
}




const Features = () => {
    return (
        <section className="w-full space-y-12 px-4 md:px-6 py-24 bg-primary-light">
            <FadeIn>
                <Title level={2} className="tracking-wide text-center text-content-heading">
                    Different by design
                </Title>
            </FadeIn>
            <FadeInStagger className="w-full  flex-wrap md:grid md:grid-cols-4 flex flex-col items-center justify-between gap-4 max-w-5xl mx-auto">
                {
                    FEATURES_DATA.map((feature, index) => (
                        <FadeInItem key={index} className="h-full">
                            <FeatureCard {...feature} />
                        </FadeInItem>
                    ))
                }
            </FadeInStagger>
        </section>
    )
}

export default Features;
