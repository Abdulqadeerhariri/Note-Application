import { useContext, useEffect, useState } from 'react'
import { NoteContext } from '../context/NoteContext.jsx'

const SavedNote = () => {
    const { notes, deleteNote } = useContext(NoteContext)
    const [activeNote, setActiveNote] = useState(null)

    useEffect(() => {
        if (notes.length) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setActiveNote((prev) => prev ?? notes[0])
        } else {
            setActiveNote(null)
        }
    }, [notes])

    return (
        <main className='min-h-screen bg-slate-950 text-slate-50'>
            <div className='relative overflow-hidden'>
                <div className='absolute left-0 top-12 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl'></div>
                <div className='absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl'></div>
            </div>

            <div className='relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
                <div className='mb-10 rounded-[32px] border border-cyan-400/10 bg-slate-900/90 p-8 shadow-[0_40px_120px_-45px_rgba(6,182,212,0.35)] backdrop-blur-xl'>
                    <p className='text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80'>Saved notes</p>
                    <h1 className='mt-4 text-4xl font-semibold text-white'>Review your ideas in one place.</h1>
                    <p className='mt-3 max-w-2xl text-base text-slate-400'>Browse your saved notes, preview content, and keep your most important thoughts organized.</p>
                </div>

                <div className='grid gap-6 lg:grid-cols-[0.95fr_1.05fr]'>
                    <section className='rounded-[32px] border border-cyan-400/10 bg-slate-900/95 p-6 shadow-[0_20px_80px_-30px_rgba(6,182,212,0.25)] sm:p-8'>
                        <div className='mb-6 flex items-center justify-between gap-4'>
                            <div>
                                <p className='text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/80'>Library</p>
                                <h2 className='mt-2 text-2xl font-semibold text-white'>All saved notes</h2>
                            </div>
                            <span className='rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 ring-1 ring-cyan-400/20'>{notes.length} total</span>
                        </div>

                        <div className='recent-note grid gap-4 overflow-auto pr-2 max-h-[620px]'>
                            {notes.length === 0 ? (
                                <div className='flex min-h-[240px] flex-col items-center justify-center rounded-[28px] border border-cyan-400/15 bg-slate-950/80 text-center text-slate-400'>
                                    <p className='text-lg font-semibold text-slate-200'>No notes yet</p>
                                    <p className='mt-2 max-w-sm text-sm'>Create your first note from the note menu to see it here.</p>
                                </div>
                            ) : (
                                notes.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveNote(item)}
                                        className={`w-full rounded-[24px] border p-5 text-left transition ${activeNote?.id === item.id ? 'border-cyan-400/60 bg-cyan-400/10 shadow-[0_12px_40px_-24px_rgba(56,189,248,0.75)]' : 'border-cyan-400/10 bg-slate-950/80 hover:border-cyan-300 hover:bg-slate-900'}`}
                                    >
                                        <div className='flex items-start justify-between gap-4'>
                                            <div className='min-w-0'>
                                                <h3 className='truncate text-lg font-semibold text-white'>{item.title}</h3>
                                                <p className='mt-2 max-h-14 overflow-hidden text-sm leading-6 text-slate-400'>{item.note}</p>
                                            </div>
                                            <button
                                                onClick={(event) => {
                                                    event.stopPropagation()
                                                    deleteNote(item.id)
                                                }}
                                                className='rounded-full border border-rose-400/20 bg-rose-500/10 px-3 py-1 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/20'
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>
                    </section>

                    <aside className='rounded-[32px] border border-cyan-400/10 bg-slate-950/95 p-6 shadow-[0_20px_80px_-30px_rgba(6,182,212,0.25)] sm:p-8'>
                        <div className='mb-5'>
                            <p className='text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/80'>Preview</p>
                            <h2 className='mt-3 text-2xl font-semibold text-white'>Selected note</h2>
                        </div>

                        {activeNote ? (
                            <div className='rounded-[28px] border border-cyan-400/10 bg-slate-900/80 p-6'>
                                <h3 className='text-2xl font-semibold text-white'>{activeNote.title}</h3>
                                <p className='mt-4 whitespace-pre-line text-base leading-8 text-slate-300'>{activeNote.note}</p>
                            </div>
                        ) : (
                            <div className='flex min-h-[320px] flex-col items-center justify-center rounded-[28px] border border-dashed border-cyan-400/15 bg-slate-900/80 px-6 py-8 text-center text-slate-400'>
                                <p className='text-lg font-semibold text-white'>Nothing selected yet</p>
                                <p className='mt-3 max-w-sm text-sm'>Tap a note on the left to preview it instantly.</p>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </main>
    )
}

export default SavedNote