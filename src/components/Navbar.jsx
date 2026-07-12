import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <header className='border-b border-cyan-300/20 bg-slate-950/95 text-white backdrop-blur-xl'>
            <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10'>
                <Link to='/' className='flex items-center gap-3'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400 text-xl font-bold text-slate-950 shadow-[0_14px_40px_-25px_rgba(56,189,248,0.9)]'>A</div>
                    <div>
                        <h1 className='text-xl font-semibold tracking-tight text-white'>AeroNotes</h1>
                        <p className='text-sm text-cyan-200/90'>A premium note workspace</p>
                    </div>
                </Link>

                <nav className='hidden items-center gap-8 md:flex'>
                    <Link to='/' className='text-sm font-medium text-cyan-100 transition hover:text-cyan-300'>Note Menu</Link>
                    <Link to='/saved-note' className='text-sm font-medium text-cyan-100 transition hover:text-cyan-300'>Saved Notes</Link>
                    <Link to='/profile' className='rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20 hover:text-white'>Profile</Link>
                </nav>
            </div>
        </header>
    )
}

export default Navbar