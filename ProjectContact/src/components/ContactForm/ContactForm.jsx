//
import React, { useState } from "react";
import styles from "./ContactForm.module.css";
import Button from "../Button/Button";
import { MdMessage } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";

const ContactForm = () => {
  const [name, setName] = useState("soumya ranjan");
  const [email, setEmail] = useState("soumya@gmail.com");
  const [text, setText] = useState("good morning");

  const onSubmit = (event) => {
    event.preventDefault();
    setName(event.target[0].value);
    setEmail(event.target[1].value);
    setText(event.target[2].value);

    console.log({ name, email, text });
  };

  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
        {/* Form Section */}
        <div className={styles.contact_form}>
          <div className={styles.top_btn}>
            <Button
              text=" VIA SUPPORT CHAT"
              icon={<MdMessage fontSize="21px" />}
            />

            <Button text=" VIA CALL" icon={<FaPhone fontSize="21px" />} />
          </div>
          <Button
            isOutline={true}
            text=" VIA EMAIL FORM"
            icon={<MdOutlineMail fontSize="21px" />}
          />
          <form onSubmit={onSubmit}>
            <div className={styles.form_control}>
              <label htmlFor="name">Name</label>
              <input type="text" name="name" />
            </div>
            <div className={styles.form_control}>
              <label htmlFor="email">Email</label>
              <input type="email" name="email" />
            </div>
            <div className={styles.form_control}>
              <label htmlFor="text">Text</label>
              <textarea id="text" name="text" />
            </div>
            <div style={{ display: "flex", justifyContent: "end" }}>
              <Button text="SUBMIT HERE" />
            </div>
            {/* <div>{name + " " + email + " " + text}</div>  // uncomment this to see your name and email in a empty div */}
          </form>
        </div>

        {/* Image Section */}
        <div className={styles.contact_image}>
          <img src="/images/contact.svg" alt="contact img" />
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
