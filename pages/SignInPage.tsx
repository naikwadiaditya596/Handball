import { SignIn } from "@clerk/clerk-react";

const SignInPage = () => (
  <div className="min-h-[calc(100vh-128px)] flex items-center justify-center">
    <SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" />
  </div>
);

export default SignInPage;
