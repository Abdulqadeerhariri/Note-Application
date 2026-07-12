import { useContext, useMemo, useState } from 'react'
import { NoteContext } from '../context/NoteContext.jsx'

const NoteMenu = () => {
  const { notes, addNote } = useContext(NoteContext)

  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')

  const wordCount = useMemo(() => note.trim().split(/\s+/).filter(Boolean).length, [note])
  const charCount = note.length
  const savedCount = notes.length

  const saveHandler = () => {
    if (!title.trim() || !note.trim()) return
    addNote(title.trim(), note.trim())
    setTitle('')
    setNote('')
  }

  return (
    <main className='min-h-screen bg-slate-950 text-slate-50'>
      <div className='relative overflow-hidden'>
        <div className='absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl'></div>
        <div className='absolute right-0 top-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl'></div>
      </div>

      <div className='relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
        <section className='mb-10 rounded-[32px] border border-cyan-400/10 bg-slate-900/90 p-8 shadow-[0_40px_120px_-45px_rgba(6,182,212,0.35)] backdrop-blur-xl sm:p-10'>
          <div className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
            <div className='max-w-2xl'>
              <p className='text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80'>Workspace</p>
              <h1 className='mt-4 text-4xl font-semibold text-white sm:text-5xl'>Write smarter notes with a premium feel.</h1>
              <p className='mt-4 text-base leading-8 text-slate-300'>A modern note manager built for fast capture, clean structure, and a polished productivity workflow.</p>
            </div>

            <div className='inline-flex gap-4 rounded-full bg-slate-950/95 px-5 py-3 ring-1 ring-cyan-400/20'>
              <div className='flex items-center justify-center rounded-full bg-cyan-400 p-3 text-slate-950 shadow-md shadow-cyan-400/20'>
                <span className='text-lg font-bold'>{savedCount}</span>
              </div>
              <div>
                <p className='text-sm uppercase tracking-[0.2em] text-cyan-300/80'>Saved notes</p>
                <p className='text-lg font-semibold text-white'>{savedCount} stored</p>
              </div>
            </div>
          </div>
        </section>

        <div className='grid gap-6 xl:grid-cols-[1.2fr_0.8fr]'>
          <section className='rounded-[32px] border border-cyan-400/10 bg-slate-950/95 p-6 shadow-[0_20px_80px_-30px_rgba(6,182,212,0.28)] sm:p-8'>
            <div className='mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <h2 className='text-2xl font-semibold text-white'>New note</h2>
                <p className='mt-2 text-sm text-slate-400'>Add a quick idea or a longer thought and save it instantly.</p>
              </div>
              <div className='rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 ring-1 ring-cyan-400/20'>Fast capture</div>
            </div>

            <div className='space-y-6'>
              <div>
                <label className='mb-2 block text-sm font-medium text-cyan-300'>Title</label>
                <input
                  type='text'
                  placeholder='Title your note'
                  className='h-14 w-full rounded-3xl border border-cyan-400/10 bg-slate-950 px-5 text-base text-white outline-none placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20'
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className='mb-2 block text-sm font-medium text-cyan-300'>Note</label>
                <textarea
                  placeholder='Write your note...'
                  className='min-h-[210px] w-full rounded-[28px] border border-cyan-400/10 bg-slate-950 px-5 py-4 text-base text-white outline-none placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20'
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <div className='grid grid-cols-2 gap-3 sm:w-1/2'>
                  <div className='rounded-3xl border border-cyan-400/10 bg-slate-900/80 px-4 py-3'>
                    <p className='text-xs uppercase tracking-[0.2em] text-cyan-300/80'>Words</p>
                    <p className='mt-2 text-2xl font-semibold text-white'>{wordCount}</p>
                  </div>
                  <div className='rounded-3xl border border-cyan-400/10 bg-slate-900/80 px-4 py-3'>
                    <p className='text-xs uppercase tracking-[0.2em] text-cyan-300/80'>Chars</p>
                    <p className='mt-2 text-2xl font-semibold text-white'>{charCount}</p>
                  </div>
                </div>

                <button
                  className='inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300'
                  onClick={saveHandler}
                >
                  Save note
                </button>
              </div>
            </div>
          </section>

          <aside className='rounded-[32px] border border-cyan-400/10 bg-slate-950/95 p-6 shadow-[0_20px_80px_-30px_rgba(6,182,212,0.28)] sm:p-8'>
            <div className='mb-6'>
              <p className='text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/80'>Dashboard</p>
              <h2 className='mt-3 text-2xl font-semibold text-white'>Workspace overview</h2>
            </div>

            <div className='space-y-4'>
              <div className='rounded-3xl border border-cyan-400/15 bg-slate-950/80 px-5 py-4'>
                <p className='text-sm text-slate-400'>Saved notes</p>
                <p className='mt-2 text-3xl font-semibold text-white'>{savedCount}</p>
              </div>
              <div className='rounded-3xl border border-cyan-400/15 bg-slate-950/80 px-5 py-4'>
                <p className='text-sm text-slate-400'>Average note length</p>
                <p className='mt-2 text-3xl font-semibold text-white'>{savedCount ? Math.round(notes.reduce((sum, item) => sum + item.note.length, 0) / savedCount) : 0} chars</p>
              </div>
              <div className='rounded-3xl border border-cyan-400/15 bg-slate-950/80 px-5 py-4'>
                <p className='text-sm text-slate-400'>Guidance</p>
                <p className='mt-2 text-sm text-slate-300'>Use short titles, keep notes concise, and save frequently to build a clean archive.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default NoteMenu