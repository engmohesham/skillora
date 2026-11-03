import { Suspense } from "react";
import CheckoutResult from "@/components/checkout/CheckoutResult";
import { setRequestLocale } from "next-intl/server";
import { privateMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => privateMeta(params, "Result");

export default async function CheckoutResultPage({ params }) {
  setRequestLocale((await params).locale);
  return (
    <Suspense>
      <CheckoutResult />
    </Suspense>
  );
}
