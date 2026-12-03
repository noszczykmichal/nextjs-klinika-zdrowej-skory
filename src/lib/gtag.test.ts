// The IDs and labels are read from env vars when the module loads, so each
// test sets the env first and then imports a fresh copy of the module.
const loadGtag = async (env: Record<string, string | undefined> = {}) => {
  vi.stubEnv("NEXT_PUBLIC_GOOGLE_ADS_ID", env.adsId);
  vi.stubEnv("NEXT_PUBLIC_ADS_LABEL_PHONE", env.phone);
  vi.stubEnv("NEXT_PUBLIC_ADS_LABEL_FORM", env.form);
  vi.stubEnv("NEXT_PUBLIC_ADS_LABEL_BOOKSY", env.booksy);
  vi.resetModules();
  return import("@/lib/gtag");
};

const CONFIGURED = {
  adsId: "AW-123",
  phone: "phone-label",
  form: "form-label",
  booksy: "booksy-label",
};

describe("gtag helpers", () => {
  const gtagSpy = vi.fn();

  beforeEach(() => {
    window.gtag = gtagSpy;
  });

  afterEach(() => {
    delete window.gtag;
    vi.unstubAllEnvs();
  });

  describe("config", () => {
    it("reads the Ads ID and conversion labels from env vars", async () => {
      const { ADS_ID, LABELS } = await loadGtag(CONFIGURED);

      expect(ADS_ID).toBe("AW-123");
      expect(LABELS).toEqual({
        phone: "phone-label",
        form: "form-label",
        booksy: "booksy-label",
      });
    });

    it("falls back to empty strings when the env vars are not set", async () => {
      const { ADS_ID, LABELS } = await loadGtag();

      expect(ADS_ID).toBe("");
      expect(LABELS).toEqual({ phone: "", form: "", booksy: "" });
    });
  });

  describe("trackConversion", () => {
    it("sends a beacon conversion event to the configured account", async () => {
      const { trackConversion, LABELS } = await loadGtag(CONFIGURED);

      trackConversion(LABELS.phone);

      expect(gtagSpy).toHaveBeenCalledTimes(1);
      expect(gtagSpy).toHaveBeenCalledWith("event", "conversion", {
        send_to: "AW-123/phone-label",
        transport_type: "beacon",
      });
    });

    it("does nothing when the Ads ID is not configured", async () => {
      const { trackConversion } = await loadGtag({ phone: "phone-label" });

      trackConversion("phone-label");

      expect(gtagSpy).not.toHaveBeenCalled();
    });

    it("does nothing when the label is empty", async () => {
      const { trackConversion, LABELS } = await loadGtag({ adsId: "AW-123" });

      trackConversion(LABELS.form);

      expect(gtagSpy).not.toHaveBeenCalled();
    });

    it("does not throw when the gtag script has not loaded", async () => {
      const { trackConversion } = await loadGtag(CONFIGURED);
      delete window.gtag;

      expect(() => trackConversion("phone-label")).not.toThrow();
    });
  });

  describe("updateConsent", () => {
    it.each(["granted", "denied"] as const)(
      "updates every consent type to %s",
      async (choice) => {
        const { updateConsent } = await loadGtag();

        updateConsent(choice);

        expect(gtagSpy).toHaveBeenCalledWith("consent", "update", {
          ad_storage: choice,
          ad_user_data: choice,
          ad_personalization: choice,
          analytics_storage: choice,
        });
      },
    );

    it("does not throw when the gtag script has not loaded", async () => {
      const { updateConsent } = await loadGtag();
      delete window.gtag;

      expect(() => updateConsent("granted")).not.toThrow();
    });
  });
});
