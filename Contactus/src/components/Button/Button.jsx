import styles from "./Button.module.css";


const Button = (props) => {
   const {isOutline,icons , text, ...rest} = props;  // Destructuring
  return (
    <button {...rest} className={isOutline ? styles.OutlineBtn : styles.primaryBtn}>
        
        {icons}

      {text}
    </button>
    
    
  )
}

export default Button