import WhatTheySay from "@/components/WhatTheySay";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <WhatTheySay />
    </>
  );
}