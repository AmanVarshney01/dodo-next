"use client";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { useQuery } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import type { PaymentItems } from "@dodopayments/better-auth"

export default function Dashboard({
	customerState,
	session,
}: {
	customerState: PaymentItems | null;
	session: typeof authClient.$Infer.Session;
}) {
	const privateData = useQuery(trpc.privateData.queryOptions());

	const hasProSubscription = customerState?.items.length! > 0;
	console.log("Active subscriptions:", customerState?.items);

	return (
		<>
			<p>API: {privateData.data?.message}</p>
			<p>Plan: {hasProSubscription ? "Pro" : "Free"}</p>
			{hasProSubscription ? (
				<Button onClick={async () => await authClient.dodopayments.customer.portal()}>
					Manage Subscription
				</Button>
			) : (
				<Button
					onClick={async () => await authClient.dodopayments.checkout({
						slug: "pro"
					})}
				>
					Upgrade to Pro
				</Button>
			)}
		</>
	);
}
