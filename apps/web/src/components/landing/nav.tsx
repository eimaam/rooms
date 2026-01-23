import { Link } from "react-router-dom"
import { Logo } from "../ui/Logo"
import { Button } from "../ui/Button"

const Nav = () => {
  return (
    <nav className="w-[95%] md:w-2/3 sticky my-6 mx-auto py-3 px-4 md:px-6 flex items-center justify-between rounded-2xl bg-primary-light text-base">

        <Logo />
        <div className="flex items-center gap-6">
            <Link to="#features">
            Features
            </Link>
            <Button>
                Request an Invite
            </Button>
        </div>
    </nav>
  )
}

export default Nav