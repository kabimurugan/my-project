import React from 'react'
import {
    FaRocket,
    FaBook,
    FaReact
} from 'react-icons/fa'
const Aside = () => {

    const links = [
        {
            linkName: "Vite Documentaion",
            icon: <FaBook />,
            href: "#"
        },
        {
            linkName: "React Guide",
            icon: <FaReact />,
            href: "#"
        },
        {
            linkName: "Frontend Trend",
            icon: <FaRocket />,
            href: "#"
        },
    ];
    
  return (
    <aside className='bg-gray-200 space-x-3 space-y-3 p-4'>
        <h1 className='text-2xl font-bold'>Realated Links</h1>

        <ul>
            {/* <li><a className='text-blue-600 flex gap-2 items-center' href="#"> <FaBook /> Vite Documentaion</a></li>
            <li><a className='text-blue-600 flex gap-2 items-center' href="#"> <FaReact /> React Guide</a></li>
            <li><a className='text-blue-600 flex gap-2 items-center' href="#"> <FaRocket /> Frontend Trend</a></li> */}

            {links.map((item,index) => (
                <li key={index}><a className='text-blue-600 flex gap-2 items-center' href={item.href}> {item.icon} {item.linkName}</a></li>
            ))}
        </ul>
    </aside>
  )
}

export default Aside