import styles from "./MenuTitle.module.css"


export default function MenuTitle({title, width, left, right}:{
    title?: string,
    width?: number,
    left?: number,
    right?: number
}) {
    const titleStyle: React.CSSProperties = {
        width: width ? `${width}px` : undefined,
        left:  left ?  `${left}px` : undefined,
        right: right ? `${right}px` : undefined
    };
    return (
      title && (
        <div className={styles["mainTitleWrap"]} style ={titleStyle}>
          <div className={styles["topLine"]} />
          <div className={styles["mainTitle"]}>{title}</div>
        </div>
      )
    )
}