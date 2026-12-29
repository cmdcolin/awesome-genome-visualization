import { useState } from 'react'
import ImageDialog from './ImageDialog'
import styles from './ToolFigure.module.css'

export default function ToolFigure({
  img,
  name,
  width,
  height,
}: {
  img?: string
  name: string
  width?: number
  height?: number
}) {
  const [expanded, setExpanded] = useState(false)
  const alt = `screenshot of ${name}`
  return (
    <figure className={styles.figure}>
      {img !== undefined ? (
        <button
          type="button"
          className={styles.button}
          aria-label={`Enlarge ${alt}`}
          onClick={() => {
            if (window.innerWidth >= 640) {
              setExpanded(true)
            }
          }}
        >
          <img
            alt={alt}
            loading="lazy"
            className={styles.image}
            width={width}
            height={height}
            src={img}
          />
        </button>
      ) : (
        <p>No screenshot</p>
      )}
      {expanded && img !== undefined ? (
        <ImageDialog
          img={img}
          alt={alt}
          onClose={() => {
            setExpanded(false)
          }}
        />
      ) : null}
    </figure>
  )
}
