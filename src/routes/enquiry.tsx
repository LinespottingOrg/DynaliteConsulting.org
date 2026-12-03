import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/enquiry")({
  validateSearch: (search: Record<string, unknown>) => ({
    house: typeof search.house === "string" ? search.house : undefined,
  }),
  beforeLoad: ({ search }) => {
    throw redirect({ to: "/contact", search });
  },
});
