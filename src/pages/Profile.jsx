const Profile = () => {
  return (
    <main className='min-h-screen bg-slate-950 text-slate-50'>
      <div className='relative overflow-hidden'>
        <div className='absolute left-0 top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl'></div>
        <div className='absolute right-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl'></div>
      </div>

      <div className='relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8'>
        <div className='rounded-[32px] border border-cyan-400/10 bg-slate-900/95 p-8 shadow-[0_40px_120px_-45px_rgba(6,182,212,0.35)] backdrop-blur-xl sm:p-10'>
          <div className='mb-10 grid gap-8 lg:grid-cols-[0.9fr_0.7fr]'>
            <div>
              <p className='text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300/80'>Profile</p>
              <h1 className='mt-4 text-4xl font-semibold text-white'>Your workspace identity</h1>
              <p className='mt-3 text-base leading-8 text-slate-400'>Bring a polished presence to your account with an elegant, minimal profile setup.</p>
            </div>
            <div className='rounded-[28px] border border-cyan-400/10 bg-slate-950/90 p-5'>
              <p className='text-sm uppercase tracking-[0.2em] text-cyan-300/80'>Tip</p>
              <p className='mt-3 text-sm leading-7 text-slate-300'>Use a real name and email to keep your workspace trustworthy and easy to manage.</p>
            </div>
          </div>

          <form className='space-y-6'>
            <div className='grid gap-6 lg:grid-cols-2'>
              <div className='space-y-2'>
                <label className='block text-sm font-medium text-slate-300'>First name</label>
                <input type='text' placeholder='First Name' className='h-14 w-full rounded-3xl border border-cyan-400/10 bg-slate-950 px-5 text-base text-white outline-none placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20' />
              </div>
              <div className='space-y-2'>
                <label className='block text-sm font-medium text-slate-300'>Last name</label>
                <input type='text' placeholder='Last Name' className='h-14 w-full rounded-3xl border border-cyan-400/10 bg-slate-950 px-5 text-base text-white outline-none placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20' />
              </div>
            </div>

            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-300'>Email address</label>
              <input type='email' placeholder='name@example.com' className='h-14 w-full rounded-3xl border border-cyan-400/10 bg-slate-950 px-5 text-base text-white outline-none placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20' />
            </div>

            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-300'>Password</label>
              <input type='password' placeholder='Password' className='h-14 w-full rounded-3xl border border-cyan-400/10 bg-slate-950 px-5 text-base text-white outline-none placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20' />
            </div>

            <div className='rounded-[28px] border border-cyan-400/10 bg-slate-950/80 p-5'>
              <p className='text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/80'>Why this matters</p>
              <p className='mt-3 text-sm leading-7 text-slate-400'>A clean profile area gives your workspace a professional edge and helps keep your notes connected to your identity.</p>
            </div>

            <div className='flex justify-end'>
              <button type='button' className='inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300'>Save profile</button>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}

export default Profile