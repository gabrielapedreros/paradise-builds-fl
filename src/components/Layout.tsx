import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ReviewsScroll } from "./ReviewsScroll";
import { CallCta } from "./CallCta";

export function Layout({
  children,
  showReviews = true,
  showCallCta = true,
}: {
  children: ReactNode;
  showReviews?: boolean;
  showCallCta?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      {showReviews && (
        <>
          <div className="section-rule" />
          <ReviewsScroll />
        </>
      )}
      {showCallCta && (
        <>
          <div className="section-rule" />
          <CallCta />
        </>
      )}
      <SiteFooter />
    </div>
  );
}
