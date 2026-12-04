"use client";

import { useState } from "react";
import { Form } from "react-final-form";

import ContactFormContent from "@/components/Layout/Footer/ContactForm/ContactFormContent/ContactFormContent";
import { FormValues } from "@/types/types";
import { LABELS, trackConversion } from "@/lib/gtag";

type ContactFormValues = Pick<
  FormValues,
  "full_name" | "email" | "tel" | "message"
>;

const SUBMIT_ERROR_MESSAGE = "Nie udało się wysłać wiadomości";

export default function ContactForm() {
  const [errorState, setErrorState] = useState({
    errorMessage: "",
    hasError: false,
  });

  const submitHandler = async (formData: ContactFormValues) => {
    try {
      setErrorState({
        errorMessage: "",
        hasError: false,
      });
      const data = {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      };

      const sendData = await fetch("https://formspree.io/f/xvgrklwk", data);
      const response = await sendData.json();

      if (!sendData.ok || !response.ok) {
        throw new Error(
          `Formspree rejected the submission (HTTP ${sendData.status})`,
          { cause: response },
        );
      }

      trackConversion(LABELS.form);
    } catch (error) {
      // Details are for debugging only; visitors always get a Polish message.
      console.error("Contact form submission failed:", error);
      setErrorState({
        errorMessage: SUBMIT_ERROR_MESSAGE,
        hasError: true,
      });
    }
  };

  return (
    <Form
      onSubmit={submitHandler}
      render={({ handleSubmit, submitting, submitSucceeded, form }) => (
        <ContactFormContent
          handleSubmit={handleSubmit}
          submitting={submitting}
          submitSucceeded={submitSucceeded}
          formRestartHandler={form.restart}
          errorData={errorState}
          setErrorHandler={setErrorState}
        />
      )}
    />
  );
}
