import {
  FigmaHero,
  RequestToDone,
  WalletFeatures,
  PurposeCards,
  AiSection,
  FaqSection,
  ClosingCta,
} from "./figma-sections";

export function LandingPage() {
  return (
    <>
      <FigmaHero />
      <RequestToDone />
      <WalletFeatures />
      <PurposeCards />
      <AiSection />
      <FaqSection />
      <ClosingCta />
    </>
  );
}
