import React from "react";
import { auth } from "../_lib/auth";

export const metadata = {
  title: "Guest area",
};

export default async function Account() {
  const session = await auth();
  const firstname = session.user.name.split("").at(0);

  return (
    <h2 className="font-semibold text-2xl text-accent-400 mb-7">
      welcome, {firstname}
    </h2>
  );
}
