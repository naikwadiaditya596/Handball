import { SignUp } from "@clerk/clerk-react";

const SignUpPage = () => (
  <div className="min-h-[calc(100vh-128px)] flex items-center justify-center">
    <SignUp path="/sign-up" routing="path" signInUrl="/sign-in" />
  </div>
);

export default SignUpPage;
