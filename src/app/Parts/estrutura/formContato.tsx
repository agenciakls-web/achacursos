'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import axios from 'axios'

const fieldClassName = 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10'
const labelClassName = 'mb-2 block text-sm font-semibold text-slate-700'

export default function FormContato() {
    const [responseMessage, setResponseMessage] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [mobile, setMobile] = useState('')
    const [motivo, setMotivo] = useState('')
    const [message, setMessage] = useState('')
    const [isSuccess, setIsSuccess] = useState(false)

    const handleName = (event: ChangeEvent<HTMLInputElement>) => setName(event.target.value)
    const handleEmail = (event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)
    const handlePhone = (event: ChangeEvent<HTMLInputElement>) => setPhone(event.target.value)
    const handleMobile = (event: ChangeEvent<HTMLInputElement>) => setMobile(event.target.value)
    const handleMessage = (event: ChangeEvent<HTMLTextAreaElement>) => setMessage(event.target.value)

    function onSubmitSend(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsSuccess(false)

        if (name.trim().length < 3) {
            setResponseMessage('O nome digitado não é válido.')
            return
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setResponseMessage('O e-mail digitado não é válido.')
            return
        }

        setResponseMessage('')
        axios.post('/api/leads', { name, email, phone, mobile, motivo, message })
            .then((response) => {
                setResponseMessage(response.data.message)
                setIsSuccess(Boolean(response.data.status))
            })
            .catch(() => setResponseMessage('Houve um erro ao enviar a mensagem. Tente novamente.'))
    }

    return (
        <form onSubmit={onSubmitSend} id="form-contact" className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                    <label htmlFor="contact-name" className={labelClassName}>Nome</label>
                    <input id="contact-name" type="text" name="name" autoComplete="name" required minLength={3} value={name} onChange={handleName} className={fieldClassName} placeholder="Como podemos chamar você?" />
                </div>
                <div>
                    <label htmlFor="contact-mobile" className={labelClassName}>Celular</label>
                    <input id="contact-mobile" type="tel" name="mobile" autoComplete="tel-national" value={mobile} onChange={handleMobile} className={fieldClassName} placeholder="(00) 00000-0000" />
                </div>
                <div>
                    <label htmlFor="contact-phone" className={labelClassName}>Telefone (opcional)</label>
                    <input id="contact-phone" type="tel" name="phone" value={phone} onChange={handlePhone} className={fieldClassName} placeholder="(00) 0000-0000" />
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="contact-email" className={labelClassName}>E-mail</label>
                    <input id="contact-email" type="email" name="email" autoComplete="email" required value={email} onChange={handleEmail} className={fieldClassName} placeholder="voce@exemplo.com" />
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="contact-reason" className={labelClassName}>Motivo do contato (opcional)</label>
                    <select id="contact-reason" name="motivo" value={motivo} onChange={(event) => setMotivo(event.target.value)} className={fieldClassName}>
                        <option value="">Selecione um motivo</option>
                        <option value="atendimento">Atendimento ao consumidor — SAC</option>
                        <option value="imprensa">Imprensa</option>
                        <option value="reclamacoes">Reclamações</option>
                        <option value="sugestoes">Sugestões</option>
                        <option value="elogios">Elogios</option>
                        <option value="bug">Reportar erro ou problema</option>
                        <option value="outro">Outro motivo</option>
                    </select>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className={labelClassName}>Mensagem</label>
                    <textarea id="contact-message" name="message" value={message} onChange={handleMessage} className={`${fieldClassName} min-h-32 resize-y`} placeholder="Escreva sua mensagem" />
                </div>
            </div>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-muted-foreground">Os campos com indicação obrigatória precisam ser preenchidos.</p>
                <button type="submit" className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                    Enviar mensagem
                </button>
            </div>
            {responseMessage && (
                <p id="response-contact" role="status" aria-live="polite" className={`rounded-xl px-4 py-3 text-sm font-medium ${isSuccess ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
                    {responseMessage}
                </p>
            )}
        </form>
    )
}
