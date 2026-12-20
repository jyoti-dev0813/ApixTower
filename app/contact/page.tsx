import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { PageIntro, Shell } from "@/components/ui/Shell";

export const metadata: Metadata = {
  title: "Contact",
  description: "Test drive, dealer and brand enquiries for the fictional APEX MOTORS studio. The form does not submit.",
};

export default function ContactPage() {
  return (
    <Shell className="py-28">
      <PageIntro
        index="07"
        kicker="Contact"
        title="Write to a brand that does not take bookings."
        lede="Choose a test drive, dealer or general enquiry. Valid details stay on this device and are not sent."
      />
      <div className="mt-12">
        <Suspense fallback={<p className="text-mist">Loading the enquiry form.</p>}>
          <EnquiryForm />
        </Suspense>
      </div>
    </Shell>
  );
}
