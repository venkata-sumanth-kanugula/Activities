import React from "react";

export default function ErrorTaskPage() {
  throw new Error("Throwed new error from day 4 child for testing purpose");
  return <div>ErrorTaskPage</div>;
}
