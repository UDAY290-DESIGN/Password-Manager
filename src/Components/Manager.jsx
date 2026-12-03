import { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import { v4 as uuidv4 } from 'uuid'

const API_URL = 'http://localhost:3000'

function Manager() {
    const [showPassword, setShowPassword] = useState(false)
    const [form, setForm] = useState({ site: '', username: '', password: '' })
    const [passwordArray, setPasswordArray] = useState(() => {
        try {
            const savedPasswords = JSON.parse(localStorage.getItem('passwords') || '[]')
            if (Array.isArray(savedPasswords)) return savedPasswords
            const migratedPasswords = savedPasswords && typeof savedPasswords === 'object' ? [savedPasswords] : []
            localStorage.setItem('passwords', JSON.stringify(migratedPasswords))
            return migratedPasswords
        } catch {
            return []
        }
    })
    const [editingId, setEditingId] = useState(null)

    useEffect(() => {
        const loadPasswords = async () => {
            try {
                const response = await fetch("http://localhost:3000")
                if (!response.ok) throw new Error('Request failed (' + response.status + ')')
                const passwords = await response.json()
                if (!Array.isArray(passwords)) throw new Error('The API returned an invalid password list.')
                setPasswordArray(passwords)
                localStorage.setItem('passwords', JSON.stringify(passwords))
            } catch (error) {
                console.error('Could not load passwords from the API:', error)
                toast.error('Could not connect to the password server.', { theme: 'dark' })
            }
        }
        loadPasswords()
    }, [])

    const copyText = (text) => {
        navigator.clipboard.writeText(text)
        toast.success('Copied to clipboard', { theme: 'dark' })
    }

    const savePassword = async () => {
        if (!form.site.trim() || !form.username.trim() || !form.password.trim()) {
            toast.error('Please fill in all three fields', { theme: 'dark' })
            return
        }
        const previousPassword = passwordArray.find((item) => item.id === editingId)
        const password = { ...form, id: editingId || uuidv4() }
        try {
            const response = await fetch("http://localhost:3000", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(password),
            })
            if (!response.ok) throw new Error('Save failed (' + response.status + ')')

            // The API inserts with POST, so remove the old record after saving its replacement.
            if (previousPassword) {
                const deleteResponse = await fetch("http://localhost:3000", {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(previousPassword),
                })
                if (!deleteResponse.ok) throw new Error('Old record cleanup failed (' + deleteResponse.status + ')')
            }

            const updatedPasswords = editingId
                ? passwordArray.map((item) => item.id === editingId ? password : item)
                : [...passwordArray, password]
            setPasswordArray(updatedPasswords)
            localStorage.setItem('passwords', JSON.stringify(updatedPasswords))
            setEditingId(null)
            setForm({ site: '', username: '', password: '' })
            toast.success(editingId ? 'Password updated' : 'Password saved', { theme: 'dark' })
        } catch (error) {
            console.error('Could not save password:', error)
            toast.error('Could not save. Check that the backend and MongoDB are running.', { theme: 'dark' })
        }
    }

    const deletePassword = async (id) => {
        if (!confirm('Delete this saved password?')) return
        const password = passwordArray.find((item) => item.id === id)
        if (!password) return
        try {
            const response = await fetch("http://localhost:3000", {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(password),
            })
            if (!response.ok) throw new Error('Delete failed (' + response.status + ')')

            const updatedPasswords = passwordArray.filter((item) => item.id !== id)
            setPasswordArray(updatedPasswords)
            localStorage.setItem('passwords', JSON.stringify(updatedPasswords))
            if (editingId === id) {
                setEditingId(null)
                setForm({ site: '', username: '', password: '' })
            }
            toast.success('Password deleted', { theme: 'dark' })
        } catch (error) {
            console.error('Could not delete password:', error)
            toast.error('Could not delete. Check that the backend and MongoDB are running.', { theme: 'dark' })
        }
    }

    const editPassword = (id) => {
        const password = passwordArray.find((item) => item.id === id)
        if (!password) return
        setForm({ site: password.site, username: password.username, password: password.password })
        setEditingId(id)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value })

    return (
        <main id="home" className="vault-page">
            <ToastContainer position="top-right" autoClose={2800} theme="dark" />
            <section className="vault-hero">
                <div className="hero-copy">
                    <span className="eyebrow"><span className="status-dot" /> YOUR PRIVATE VAULT</span>
                    <h1>Every key, <span>in one place.</span></h1>
                    <p>A calmer, clearer place to keep the details that matter.</p>
                </div>
                <div className="vault-stat">
                    <span className="stat-icon">✦</span>
                    <div><strong>{passwordArray.length.toString().padStart(2, '0')}</strong><span>saved {passwordArray.length === 1 ? 'login' : 'logins'}</span></div>
                </div>
            </section>

            <section className="panel form-panel" aria-labelledby="form-title">
                <div className="panel-heading">
                    <div><span className="section-kicker">{editingId ? 'MAKE A CHANGE' : 'ADD TO YOUR VAULT'}</span><h2 id="form-title">{editingId ? 'Edit login' : 'Save a new login'}</h2></div>
                    <span className="secure-pill"><span>✦</span> Private by design</span>
                </div>
                <form onSubmit={(event) => { event.preventDefault(); savePassword() }} className="password-form">
                    <label className="field-group field-site"><span>WEBSITE</span><input value={form.site} onChange={handleChange} placeholder="https://example.com" type="text" name="site" autoComplete="url" /></label>
                    <label className="field-group"><span>USERNAME</span><input value={form.username} onChange={handleChange} placeholder="name@example.com" type="text" name="username" autoComplete="username" /></label>
                    <label className="field-group password-field"><span>PASSWORD</span><span className="password-input-wrap"><input value={form.password} onChange={handleChange} placeholder="Enter a strong password" type={showPassword ? 'text' : 'password'} name="password" autoComplete="new-password" /><button type="button" className="visibility-button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}><img src={showPassword ? '/icons/eyecross.png' : '/icons/eye.png'} alt="" /></button></span></label>
                    <div className="form-actions"><button type="submit" className="primary-button"><span>{editingId ? '✓' : '+'}</span>{editingId ? 'Update login' : 'Save login'}</button>{editingId && <button type="button" className="cancel-button" onClick={() => { setEditingId(null); setForm({ site: '', username: '', password: '' }) }}>Cancel</button>}</div>
                </form>
            </section>

            <section id="vault" className="panel saved-panel" aria-labelledby="saved-title">
                <div className="panel-heading saved-heading">
                    <div><span className="section-kicker">YOUR COLLECTION</span><h2 id="saved-title">Saved passwords</h2></div>
                    <span className="count-pill">{passwordArray.length} {passwordArray.length === 1 ? 'item' : 'items'}</span>
                </div>
                {passwordArray.length === 0 ? (
                    <div className="empty-state"><div className="empty-icon">⌑</div><h3>Your vault is ready</h3><p>Saved logins will appear here, neatly organized and easy to find.</p></div>
                ) : (
                    <div className="password-list">
                        {passwordArray.map((item, index) => (
                            <article className="password-card" key={item.id ?? index}>
                                <div className="site-mark">{(item.site || '?').replace(/^https?:\/\//, '').charAt(0).toUpperCase()}</div>
                                <div className="credential-main">
                                    <a className="credential-site" href={item.site?.startsWith('http') ? item.site : `https://${item.site}`} target="_blank" rel="noreferrer">{item.site}</a>
                                    <button className="credential-value" onClick={() => copyText(item.username)} title="Copy username"><span>{item.username}</span><img src="/icons/clipboard-copy.svg" alt="Copy username" /></button>
                                </div>
                                <div className="credential-password"><span className="password-label">PASSWORD</span><button className="credential-value" onClick={() => copyText(item.password)} title="Copy password"><span>••••••••••</span><img src="/icons/clipboard-copy.svg" alt="Copy password" /></button></div>
                                <div className="card-actions"><button className="icon-button" onClick={() => editPassword(item.id)} aria-label="Edit login"><img src="/icons/pen.png" alt="" /></button><button className="icon-button delete-button" onClick={() => deletePassword(item.id)} aria-label="Delete login"><img src="/icons/trash.png" alt="" /></button></div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    )
}

export default Manager

