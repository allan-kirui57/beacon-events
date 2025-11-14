import Link from 'next/link'
import Image from 'next/image'

const Navbar = () => {
    return (
        <header>
            <nav>
                <Link href="/" className='logo'>
                    <Image src="/icons/logo.png" alt='Beacon Events Logo' width={24} height={24}></Image>
                    <p>Beacon Events</p>
                </Link>
                <ul>
                    <Link href="/">Home</Link>
                    <Link href="/explore">Explore Events</Link>
                    <Link href="/create">Create Event</Link>
                </ul>
            </nav>
        </header >
    )
}

export default Navbar
