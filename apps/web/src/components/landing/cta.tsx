import { Typography } from "antd";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { FadeIn } from "../ui/FadeIn";

const { Title } = Typography;



const Cta = () => {
    return (
        <section className="w-full px-4 md:px-6 py-24 mb-12">
            <FadeIn className="text-primary-light max-w-3xl mx-auto text-center bg-primary-dark p-12 rounded-2xl shadow-2xl">
                <Title level={2} className="text-white! text-5xl md:text-7xl mb-6">
                    Ready for a quieter space?
                </Title>
                <p className="text-lg md:text-xl max-w-2xl leading-relaxed mb-10 block opacity-90">
                    Join the waitlist for the next cohort of private rooms. No marketing spam, ever.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <Input placeholder="email@address.com" type="email" />
                    <Button>Request Invite</Button>
                </div>
            </FadeIn>

        </section>
    )
}

export default Cta;
