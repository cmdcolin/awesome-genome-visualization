import styles from './ImageDialog.module.css'

export default function ImageDialog({
  img,
  alt,
  onClose,
}: {
  img: string
  alt: string
  onClose: () => void
}) {
  return (
    <dialog
      ref={el => {
        if (el && !el.open) {
          el.showModal()
        }
      }}
      onClose={onClose}
      onClick={event => {
        event.currentTarget.close()
      }}
      className={styles.dialog}
    >
      <div className={styles.container}>
        <img src={img} alt={alt} className={styles.image} />
      </div>
    </dialog>
  )
}
