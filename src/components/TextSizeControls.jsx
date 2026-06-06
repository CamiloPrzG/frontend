import { useState, useEffect } from 'react'
import { Plus, Minus } from 'lucide-react'
import styles from './TextSizeControls.module.css'

const TextSizeControls = ({ isMobile }) => {
    const [textSize, setTextSize] = useState(100)

    useEffect(() => {
        const savedSize = localStorage.getItem('textSize')
        if (savedSize) {
            setTextSize(parseInt(savedSize, 10))
            document.documentElement.style.fontSize = `${savedSize}%`
        }
    }, [])

    const increaseSize = () => {
        const newSize = Math.min(textSize + 10, 150)
        setTextSize(newSize)
        document.documentElement.style.fontSize = `${newSize}%`
        localStorage.setItem('textSize', newSize.toString())
    }

    const decreaseSize = () => {
        const newSize = Math.max(textSize - 10, 80)
        setTextSize(newSize)
        document.documentElement.style.fontSize = `${newSize}%`
        localStorage.setItem('textSize', newSize.toString())
    }

    if (!isMobile) return null

    return (
        <div className={styles.controls}>
            <button
                className={styles.button}
                onClick={decreaseSize}
                aria-label="Disminuir tamaño de texto"
                disabled={textSize <= 80}
            >
                <span className={styles.letter}>A</span>
                <Minus size={20} />
            </button>
            <button
                className={styles.button}
                onClick={increaseSize}
                aria-label="Aumentar tamaño de texto"
                disabled={textSize >= 150}
            >
                <span className={styles.letter}>A</span>
                <Plus size={20} />
            </button>
        </div>
    )
}

export default TextSizeControls
