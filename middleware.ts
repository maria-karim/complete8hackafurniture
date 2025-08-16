import { authMiddleware } from "@clerk/nextjs/server";

export default authMiddleware();

export const config = {
  matcher: ["/((?!_next|.*\\..*|favicon.ico).*)"],
};











// import { authMiddleware } from "@clerk/nextjs";

// export default authMiddleware();

// export const config = {
//   matcher: ["/((?!_next|.*\\..*|favicon.ico).*)"],
// };
