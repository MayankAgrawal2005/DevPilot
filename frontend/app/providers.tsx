// "use client";

// import { ThemeProvider } from "next-themes";
// import { Toaster } from "sonner";

// export function Providers({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <ThemeProvider
//       attribute="class"
//       defaultTheme="system"
//       enableSystem
//       disableTransitionOnChange
//     >
//       {children}

//       <Toaster
//         position="top-center"
//         richColors
//         closeButton
//         duration={3000}
//         theme="system"
//       />
//     </ThemeProvider>
//   );
// }

"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

export function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}

      <Toaster
        position="top-center"
        closeButton
        duration={4000}
        theme="light"
        toastOptions={{
          classNames: {
            toast: "custom-toast",
            title: "custom-toast-title",
            description: "custom-toast-description",
            success: "custom-toast-success",
            error: "custom-toast-error",
            closeButton: "custom-toast-close",
          },
        }}
      />
    </ThemeProvider>
  );
}