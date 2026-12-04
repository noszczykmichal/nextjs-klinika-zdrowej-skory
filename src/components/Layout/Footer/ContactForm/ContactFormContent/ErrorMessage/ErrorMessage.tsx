import { ErrorState } from "@/types/types";
import { Dispatch, SetStateAction, useEffect, useId, useRef } from "react";
import { CSSTransition } from "react-transition-group";

interface ErrorMessageProps {
  errorData: ErrorState;
  setErrorHandler: Dispatch<SetStateAction<ErrorState>>;
}

export default function ErrorMessage({
  errorData,
  setErrorHandler,
}: ErrorMessageProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const { errorMessage, hasError } = errorData;
  const errorHandlerRef = useRef<NodeJS.Timeout>(null);
  const headingId = useId();
  const detailsId = useId();
  const hintId = useId();

  useEffect(() => {
    if (hasError) {
      errorHandlerRef.current = setTimeout(
        () =>
          setErrorHandler((prevState) => ({ ...prevState, hasError: false })),
        4000,
      );
    }

    return () => {
      if (errorHandlerRef.current) {
        clearTimeout(errorHandlerRef.current);
      }
    };
  }, [hasError, setErrorHandler]);

  return (
    <CSSTransition
      in={hasError}
      timeout={300}
      classNames="fade"
      mountOnEnter
      unmountOnExit
      nodeRef={nodeRef}
    >
      <div
        className="bg-black-100 absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-lg opacity-90"
        ref={nodeRef}
        role="alert"
        aria-labelledby={headingId}
        aria-describedby={`${detailsId} ${hintId}`}
      >
        <h3
          id={headingId}
          className="text-white-100 text-center text-xl font-semibold"
        >
          Coś poszło nie tak...
        </h3>
        <p id={detailsId} className="text-white-100">
          Błąd: {errorMessage}
        </p>
        <p id={hintId} className="text-white-100 text-center">
          Spróbuj ponownie później lub skontaktuj się z nami telefonicznie.
        </p>
      </div>
    </CSSTransition>
  );
}
