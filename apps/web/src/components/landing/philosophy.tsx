import { Typography } from "antd";
import { Eye, Shield, type LucideIcon } from "lucide-react";
import { Card } from "../ui/Card";

const { Title } = Typography;

const WHY_DATA: { icon: LucideIcon, title: string, description: string }[] = [
  {
    icon: Eye,
    title: "Presence",
    description: "Subtle indicators that let you know who is currently active without being intrusive."
  },
  {
    icon: Shield,
    title: "Reliability",
    description: "Built on a robust architecture that ensures your messages are delivered instantly, every time."
  }
]

import { FadeIn, FadeInItem, FadeInStagger } from "../ui/FadeIn";

const Philosophy = () => {
  return (
    <section className="w-full px-4 md:px-6 py-24 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
      <FadeIn>
        <Title level={2} className="text-content-heading">
          Why rooms exists
        </Title>
        <div className="space-y-4">
          <p className="leading-relaxed text-base">
            Modern communication tools are built for scale, but the best conversations happen in small, trusted groups. We built rooms to reclaim that intimacy.
          </p>
          <p className="leading-relaxed text-base">
            Instead of chasing engagement, we focus on presence. Knowing who is there, knowing your message was delivered, and knowing your data is yours alone.
          </p>
          <p className="leading-relaxed text-base">
            It is a quiet interface for serious work and genuine connection.
          </p>
        </div>
      </FadeIn>
      <FadeInStagger className="flex flex-col gap-4">
        {
          WHY_DATA.map((item, index) => (
            <FadeInItem key={index}>
              <Card className="w-full h-full bg-primary-light border-none shadow-sm">
                <div className="w-10 h-10 mb-3 rounded-xl flex items-center justify-center">
                  <item.icon size={20} />
                </div>
                <div className="space-y-3">
                  <h4 className="text-base font-medium">
                    {item.title}
                  </h4>
                  <p className="text-md text-content-muted">
                    {item.description}
                  </p>
                </div>
              </Card>
            </FadeInItem>
          ))
        }
      </FadeInStagger>

    </section>
  )
}

export default Philosophy;
