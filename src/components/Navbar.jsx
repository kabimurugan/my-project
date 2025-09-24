import {
    FaHome,
    FaInfoCircle,
    FaServicestack,
    FaEnvelope
} from "react-icons/fa"

function Navbar() {

    const navLink = [
        {
            name: "Home",
            icon: <FaHome />,
            href: "#"
        },

        {
            name: "About",
            icon: <FaInfoCircle />,
            href: "#"
        },

        {
            name: "Services",
            icon: <FaServicestack />,
            href: "#"
        },

        {
            name: "Contact",
            icon: <FaEnvelope />,
            href: "#"
        },
    ]

    return (
        <nav className="bg-gray-900 shadow-md text-white z-10 relative top-0">
            <div className="container mx-auto flex items-center justify-between py-4 px-6">
                <h1 className="text-2xl font-bold">My Website</h1>

                <ul className="flex space-x-6">
                    {/* <li>
                        <a href="/" className="hover:text-blue-500 flex items-center gap-1"><FaHome /> Home</a>
                    </li>
                    <li>
                        <a href="/about" className="hover:text-blue-500 flex items-center gap-1"><FaInfoCircle/> About</a>
                    </li>
                    <li>
                        <a href="/services" className="hover:text-blue-500 flex items-center gap-1"><FaServicestack /> Services</a>
                    </li>
                    <li>
                        <a href="/contact" className="hover:text-blue-500 flex items-center gap-1"> <FaEnvelope />Contact</a>
                    </li> */}

                    {navLink.map((link,index) => (
                        <li key={index}>
                            <a className="hover:text-blue-500 flex items-center gap-1" href={link.href}>

                                {link.icon}
                                {link.name}

                            </a>
                        </li>
                    ))
                    }
                </ul>
            </div>
        </nav>

    )
}

export default Navbar;
