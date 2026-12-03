import { useId, useRef } from "react";
import { CSSTransition } from "react-transition-group";

import Loader from "@/components/ui/custom/Loader/Loader";

interface LoaderMessageProps {
  submitting: boolean | undefined;
}

export default function LoaderMessage({ submitting }: LoaderMessageProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const labelId = useId();

  return (
    <CSSTransition
      in={submitting}
      timeout={300}
      classNames="fade"
      mountOnEnter
      unmountOnExit
      nodeRef={nodeRef}
    >
      <div
        className="bg-black-100 absolute inset-0 flex flex-col items-center justify-center rounded-lg opacity-90"
        ref={nodeRef}
        role="status"
        aria-labelledby={labelId}
      >
        <Loader />
        <p id={labelId} className="text-white-100">
          Wysyłanie...
        </p>
      </div>
    </CSSTransition>
  );
}
