import { useState } from 'react';

export default function InputBar({ onSend, placeholder = 'Ask about your finances...' }: { onSend: (text: string) => void; placeholder?: string }) {
    const [text, setText] = useState('');

    function submit() {
        const trimmed = text.trim();
        if (!trimmed) return;
        onSend(trimmed);
        setText('');
    }

    return (
        <div className="input-bar">
            <input
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') submit(); }}
                placeholder={placeholder}
                aria-label="chat-input"
            />
            <button onClick={submit} aria-label="send-button">
                <svg xmlns="http://www.w3.org/2000/svg" fill="#fff" width="16px" height="16px" viewBox="0 0 24 24">
                    <path fill-rule="evenodd" d="M4.10514201,11.8070619 L2.74013818,2.2520351 L22.236068,12 L2.74013818,21.7479649 L4.10514201,12.1929381 L4.87689437,12 L4.10514201,11.8070619 Z M5.25986182,5.7479649 L5.89485799,10.1929381 L13.1231056,12 L5.89485799,13.8070619 L5.25986182,18.2520351 L17.763932,12 L5.25986182,5.7479649 Z" />
                </svg>
            </button>
        </div>
    );
}
