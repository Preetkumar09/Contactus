import styles from './Contact.module.css';
import Button from '../components/Button/Button';
import { MdDisplaySettings, MdMessage,  } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import {useState} from "react";

const ContactForm = () => {
  const [name,setName]= useState("User");
  const [email,setEmail]=useState("support@gmail.com");
  const [text,setText]= useState("Subscribe to this page")

 const onSubmit =(event)=>{
  event.preventDefault();
  setName(event.target[0].value);
  setEmail(event.target[1].value);
  setText(event.target[2].value);
 };
  
  return (
    <section className={styles.container}>
      <div className={styles.contact_form}>
        <div className={styles.top_btn}>
          <Button
            text="VIA SUPPORT CHAT"
            icons={<MdMessage fontSize="24px" />}
          />
          <Button text="VIA CALL" icons={<IoMdCall />} />
        </div>
        <Button
          isOutline={true}
          text="VIA EMAIL FORM"
          icons={<MdEmail fontSize="24px" />}
        />
        <div>
        <form onSubmit={onSubmit}>
          <div className={styles.form_controller}>
            <label htmlFor="name">Name</label>
            <input type="text" name="name" />
          </div>
          <div className={styles.form_controller}>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" />
          </div>
          <div className={styles.form_controller}>
            <label htmlFor="text">Text</label>
            <textarea name="text" rows="8" />
          </div>
          <div style={{
            display:"flex",
            justifyContent:"end" ,
          }}>
            <Button text="SUBMIT" />
          </div>
          <div>{name + " " + email + " " + text}</div>
        </form>
        </div>
      </div>
      <div className={styles.contact_image}>
        <img src="/images/contactus.svg" alt="contact image" />
      </div>
    </section>
  );
};

export default ContactForm;