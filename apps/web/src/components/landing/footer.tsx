import { Link } from "react-router-dom"
import { Logo } from "../ui/Logo"
import { Typography } from "antd";

const { Text } = Typography;


const Footer = () => {
    return (
        <footer className="w-full px-12 mx-auto pt-12 pb-3 flex items-center justify-between">
            <div className="flex gap-3 items-center">
                <Logo size="small" />
                <Text>
                    &copy; 2026 rooms. Built for humans.
                </Text>
            </div>
            <div className="flex items-center gap-3">
                <Link to="/privacy" className="text-content-muted!">
                    Privacy
                </Link>
                <Link to="/privacy" className="text-content-muted!">
                    Terms
                </Link>
                <Link to="/privacy" className="text-content-muted!">
                    Manifesto
                </Link>
                <Link to="/privacy" className="text-content-muted!">
                    Twitter
                </Link>
            </div>
        </footer>
    )
}

export default Footer