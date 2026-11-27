import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/watch-listen")({
  beforeLoad: () => {
    throw redirect({
      to: "/videos",
      statusCode: 301,
    });
  },
});
