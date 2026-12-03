import { act, renderHook } from "@testing-library/react";

import { useFormSuccess } from "@/hooks/useFormSuccess/useFormSuccess";

const NO_ERROR = { errorMessage: "", hasError: false };

const setup = ({
  submitSucceeded = true,
  errorData = NO_ERROR,
}: {
  submitSucceeded?: boolean;
  errorData?: { errorMessage: string; hasError: boolean };
} = {}) => {
  const formRestartHandler = vi.fn();
  const onSuccess = vi.fn();

  const hook = renderHook((props) => useFormSuccess(props), {
    initialProps: { submitSucceeded, errorData, formRestartHandler, onSuccess },
  });

  return { ...hook, formRestartHandler, onSuccess };
};

describe("useFormSuccess", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("does not show success before the form is submitted", () => {
    const { result, formRestartHandler } = setup({ submitSucceeded: false });

    expect(result.current.showSuccess).toBe(false);

    act(() => vi.advanceTimersByTime(5000));

    expect(formRestartHandler).not.toHaveBeenCalled();
  });

  it("does not show success when the submission failed", () => {
    const { result, formRestartHandler, onSuccess } = setup({
      errorData: { errorMessage: "Nie udało się", hasError: true },
    });

    expect(result.current.showSuccess).toBe(false);

    act(() => vi.advanceTimersByTime(5000));

    expect(formRestartHandler).not.toHaveBeenCalled();
    expect(onSuccess).not.toHaveBeenCalled();
  });

  it("shows success for 4 seconds, then restarts the form", () => {
    const { result, formRestartHandler, onSuccess } = setup();

    expect(result.current.showSuccess).toBe(true);

    act(() => vi.advanceTimersByTime(3999));
    expect(result.current.showSuccess).toBe(true);

    act(() => vi.advanceTimersByTime(1));
    expect(result.current.showSuccess).toBe(false);
    expect(formRestartHandler).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(100));
    expect(formRestartHandler).toHaveBeenCalledTimes(1);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("shows success again after the next successful submission", () => {
    const { result, rerender, formRestartHandler, onSuccess } = setup();

    act(() => vi.advanceTimersByTime(4100));

    // The restarted form reports no submission until it is sent again.
    rerender({
      submitSucceeded: false,
      errorData: NO_ERROR,
      formRestartHandler,
      onSuccess,
    });
    expect(result.current.showSuccess).toBe(false);

    rerender({
      submitSucceeded: true,
      errorData: NO_ERROR,
      formRestartHandler,
      onSuccess,
    });
    expect(result.current.showSuccess).toBe(true);
  });

  it("works without an onSuccess callback", () => {
    const formRestartHandler = vi.fn();

    renderHook(() =>
      useFormSuccess({
        submitSucceeded: true,
        errorData: NO_ERROR,
        formRestartHandler,
      }),
    );

    expect(() => act(() => vi.advanceTimersByTime(4100))).not.toThrow();
    expect(formRestartHandler).toHaveBeenCalledTimes(1);
  });

  it("cancels the pending restart when unmounted", () => {
    const { unmount, formRestartHandler, onSuccess } = setup();

    act(() => vi.advanceTimersByTime(2000));
    unmount();
    act(() => vi.advanceTimersByTime(5000));

    expect(formRestartHandler).not.toHaveBeenCalled();
    expect(onSuccess).not.toHaveBeenCalled();
  });
});
