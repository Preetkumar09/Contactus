
import styles from './ContactHeader.module.css'
const ContactHeader = () => {
  return (
    <div className={`${styles.contact_section} `}>
      <h1>Contact Us</h1>
      
       <h4> We’d love to hear from you! </h4>
        <p>
          If you have any questions, feedback, or need
        support, feel free to reach out. Our team is here to help and will get
        back to you as soon as possible. Use the form below to send us a
        message, and we’ll be in touch shortly.
      </p>
    </div>
  );
}

export default ContactHeader;